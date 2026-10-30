<?php
/**
 * public/api/submit-lead.php
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * WHY THIS FILE EXISTS
 *
 * next.config.js sets `output: 'export'`. Under a static export Next.js does
 * NOT emit API routes — app/api/submit-lead/route.ts is compiled during the
 * build (it shows as `ƒ Dynamic` in the build output) but never lands in
 * out/. On the live site both of these currently return 404:
 *
 *     POST /api/submit-lead        404
 *     POST /api/submit-lead.php    404
 *
 * Every lead form on the site posts to those two endpoints and then returns
 * false. Nine forms — the four service pages, contact, partner, the capture
 * banner and the exit-intent popup — have been failing silently.
 *
 * The hosting is Hostinger / LiteSpeed, which runs PHP, so this is the
 * endpoint that actually works there. Because it lives in public/, the Next
 * build copies it to out/api/submit-lead.php on every deploy.
 *
 * If you ever move to Vercel or any Node host, drop `output: 'export'` and
 * the TypeScript route takes over automatically — submitLead.ts tries both.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * SENDING: SMTP over a plain socket. No dependencies.
 *
 * No Composer, no PHPMailer, no third-party API — nothing to install on the
 * host. Two routes are tried, in order:
 *
 *   1. Authenticated SMTP  — through ZOHO, where the domain's mailboxes live
 *      (MX = mx.zoho.com; SPF authorises only zohomail.com). Authenticated,
 *      so it passes SPF/DKIM/DMARC and lands in inboxes.
 *   2. PHP mail()          — only if SMTP fails. Sent from Hostinger, which
 *      the domain's SPF does not authorise and DMARC (p=quarantine) filters.
 *      A safety net, not a plan.
 *
 * WHY ZOHO, NOT HOSTINGER (22 Oct 2026): the first config sent through
 * smtp.hostinger.com. The server accepted every message, the form reported
 * success — and nothing reached hello@, because the domain's mail is hosted
 * at Zoho and its SPF/DMARC refuse anything Hostinger sends. If the domain's
 * email ever moves, SMTP_HOST must move with it.
 *
 * Zoho settings:
 *   host: smtp.zoho.com   (the .com data centre — matches mx.zoho.com)
 *   port: 465 with SMTP_SECURE 'ssl'
 *   user: the FULL mailbox address, e.g. hello@mybusinessdeals.co.uk
 *   pass: a Zoho APP PASSWORD (My Account -> Security -> App Passwords),
 *         not the normal login password
 *
 * FROM_EMAIL must be the SAME mailbox as SMTP_USER. Sending "from" an address
 * you have not authenticated as is the most common cause of a rejected send.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * TWO EMAILS PER JOB APPLICATION (added 22 Oct 2026)
 *
 *   1. The team notification  -> NOTIFY_EMAIL. Every form sends this.
 *   2. A confirmation         -> the applicant. Careers form only. Says the
 *      application arrived, echoes back what they sent, and explains that
 *      shortlisted applicants are contacted by email. Sent only through
 *      authenticated SMTP (never mail(), which would land in spam), and at
 *      most once per address every 6 hours, so the form cannot be used to
 *      bombard a stranger's inbox from this domain.
 *
 * The visitor's browser gets its "thanks" as soon as the team notification
 * is out; the confirmation is sent after the response is closed, so the
 * applicant never waits on a second mail server conversation.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * SETUP
 *
 *  1. The config file lives ABOVE the web root — see "Config" below and
 *     config.sample.php. It must NEVER be committed: it holds a password.
 *
 *  2. Open /api/submit-lead.php?health after every deploy. "ok":true means
 *     the config was found and has SMTP credentials.
 *
 *  3. If mail stops arriving, set DEBUG_LOG to true in the config and read
 *     lead-errors.log in this folder. Turn it off again afterwards.
 *
 * This file mirrors the contract in app/api/submit-lead/route.ts — the same
 * field list, the same honeypot, the same HTML escaping. If you add a field
 * to LeadPayload, add it to LEAD_FIELDS in both places.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * CV ATTACHMENTS (/careers/, added 12 Oct 2026)
 *
 * The careers form may send an optional file part named `cv`. It is checked
 * here — size, then type by its first bytes rather than its extension or the
 * browser's claimed MIME type, both of which the sender controls — and then
 * attached to the [APPLICATION] email as a real attachment. Nothing is written
 * to disk beyond PHP's own temporary upload file, which PHP deletes itself at
 * the end of the request. No CV is ever stored on the web server.
 *
 * Applications (source = CareersPage) must also include an email address.
 * Sales leads still only need an email OR a phone number.
 *
 * Host limit to check once in hPanel -> PHP Configuration:
 *   upload_max_filesize >= 5M   and   post_max_size >= 8M
 * If the host is set lower, the endpoint detects it and tells the applicant
 * the real limit instead of failing with a vague error.
 */

declare(strict_types=1);

// ─── Config ──────────────────────────────────────────────────────────────────
// WHERE THE CONFIG LIVES — changed 21 Oct 2026 after an outage.
//
// It used to be api/config.php, next to this file, inside the web root. The
// site is a static export: every deploy uploads a fresh api/ folder over the
// live one, and config.php is deliberately never in the build because it
// holds a mailbox password. So a deploy silently deleted it. With no SMTP
// login every form on the site — all nine, sales leads and job applications
// alike — fell through to mail(), which the host refuses, and returned 502.
// A job applicant had to message the business to say the form was broken.
//
// It now lives one level ABOVE the web root, where no deploy can reach it:
//
//     domains/mybusinessdeals.co.uk/mbd-config.php      <- here
//     domains/mybusinessdeals.co.uk/public_html/api/submit-lead.php
//
// The old api/config.php location is still read as a fallback, so nothing
// breaks during the move. Check which one is in use at /api/submit-lead.php?health
$MBD_PRIVATE = dirname(__DIR__, 2);
$configCandidates = [
    'outside web root' => $MBD_PRIVATE . '/mbd-config.php',
    'api folder'       => __DIR__ . '/config.php',
];
$config = [];
$configWhere = 'missing';
foreach ($configCandidates as $where => $path) {
    if (is_file($path)) {
        $loaded = require $path;
        if (is_array($loaded)) {
            $config = $loaded;
            $configWhere = $where;
            break;
        }
    }
}

// Leads that could not be emailed are kept here instead of being lost.
// Outside the web root, so never downloadable.
$BACKLOG_DIR = $MBD_PRIVATE . '/mbd-lead-backlog';

$SMTP_HOST   = $config['SMTP_HOST']   ?? 'smtp.hostinger.com';
$SMTP_PORT   = (int)($config['SMTP_PORT'] ?? 465);
$SMTP_USER   = $config['SMTP_USER']   ?? '';
$SMTP_PASS   = $config['SMTP_PASS']   ?? '';
$SMTP_SECURE = $config['SMTP_SECURE'] ?? 'ssl';   // 'ssl' | 'tls' | 'none'

$NOTIFY_EMAIL = $config['NOTIFY_EMAIL'] ?? 'hello@mybusinessdeals.co.uk';
$FROM_EMAIL   = $config['FROM_EMAIL']   ?? $SMTP_USER;
$FROM_NAME    = $config['FROM_NAME']    ?? 'mybusinessdeals website';

$GOOGLE_SHEET_WEBHOOK = $config['GOOGLE_SHEET_WEBHOOK'] ?? '';
$ALLOWED_ORIGIN       = $config['ALLOWED_ORIGIN'] ?? 'https://www.mybusinessdeals.co.uk';
$DEBUG_LOG            = (bool)($config['DEBUG_LOG'] ?? false);

// Applicant confirmation email (careers form only).
$APPLICANT_CONFIRMATION = (bool)($config['APPLICANT_CONFIRMATION'] ?? true);
$CAREERS_FROM_NAME      = $config['CAREERS_FROM_NAME'] ?? 'mybusinessdeals Careers';
// The promise made to applicants in that email. Change it here (or in the
// config) if the team's real turnaround changes — never leave it untrue.
$REVIEW_DAYS            = max(1, (int)($config['REVIEW_DAYS'] ?? 5));

// ─── Response helpers ────────────────────────────────────────────────────────
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond(bool $success, string $message = '', int $code = 200): void
{
    http_response_code($code);
    echo json_encode(['success' => $success, 'message' => $message]);
    exit;
}

function logError(string $msg): void
{
    global $DEBUG_LOG;
    if ($DEBUG_LOG) {
        @file_put_contents(
            __DIR__ . '/lead-errors.log',
            '[' . gmdate('c') . '] ' . $msg . PHP_EOL,
            FILE_APPEND | LOCK_EX
        );
    }
}

// ─── Portability helpers ─────────────────────────────────────────────────────
// mbstring and cURL are present on almost every host, Hostinger included —
// but if either is missing, an unguarded call is a FATAL error and the
// endpoint returns an empty body. The form would then fail silently, which
// is exactly the failure mode this file exists to fix. So: guard both.

/** "8M" / "2G" / "512K" from php.ini, as bytes. 0 means unlimited/unknown. */
function mbd_ini_bytes(string $v): int
{
    $v = trim($v);
    if ($v === '' || $v === '-1') return 0;
    $n = (int)$v;
    switch (strtoupper(substr($v, -1))) {
        case 'G': $n *= 1024;
        // fall through
        case 'M': $n *= 1024;
        // fall through
        case 'K': $n *= 1024;
    }
    return $n;
}

function mbd_cut(string $s, int $len): string
{
    return function_exists('mb_substr')
        ? mb_substr($s, 0, $len)
        : substr($s, 0, $len);
}

/**
 * Minimal SMTP client. Plain sockets, no dependencies.
 *
 * Conversation: greeting -> EHLO -> (STARTTLS -> EHLO) -> AUTH LOGIN ->
 * MAIL FROM -> RCPT TO -> DATA -> body -> QUIT. Every reply code is checked,
 * so a failure names the exact command that was refused instead of failing
 * silently. Returns [bool ok, string errorDetail].
 */
function mbd_smtp_send(array $o): array
{
    $host = $o['host']; $port = (int)$o['port']; $secure = $o['secure'];
    $timeout = 20;

    $transport = ($secure === 'ssl') ? "ssl://{$host}" : $host;
    $ctx = stream_context_create(['ssl' => [
        'verify_peer' => true, 'verify_peer_name' => true,
    ]]);

    $fp = @stream_socket_client("{$transport}:{$port}", $errno, $errstr,
        $timeout, STREAM_CLIENT_CONNECT, $ctx);
    if (!$fp) return [false, "connect failed: {$errstr} ({$errno})"];
    stream_set_timeout($fp, $timeout);

    $read = function () use ($fp): string {
        $data = '';
        while (($line = fgets($fp, 515)) !== false) {
            $data .= $line;
            // Multi-line replies use "250-"; the final line uses "250 ".
            if (isset($line[3]) && $line[3] === ' ') break;
        }
        return $data;
    };
    $cmd = function (string $c) use ($fp, $read): string {
        fwrite($fp, $c . "\r\n");
        return $read();
    };
    $code = function (string $r): int { return (int)substr(trim($r), 0, 3); };

    $g = $read();
    if ($code($g) !== 220) { fclose($fp); return [false, 'bad greeting: ' . trim($g)]; }

    $ehloHost = $_SERVER['SERVER_NAME'] ?? 'localhost';
    $r = $cmd("EHLO {$ehloHost}");
    if ($code($r) !== 250) { fclose($fp); return [false, 'EHLO refused: ' . trim($r)]; }

    if ($secure === 'tls') {
        $r = $cmd('STARTTLS');
        if ($code($r) !== 220) { fclose($fp); return [false, 'STARTTLS refused: ' . trim($r)]; }
        if (!@stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
            fclose($fp); return [false, 'TLS negotiation failed'];
        }
        $r = $cmd("EHLO {$ehloHost}");
        if ($code($r) !== 250) { fclose($fp); return [false, 'EHLO after TLS refused: ' . trim($r)]; }
    }

    if ($o['user'] !== '') {
        $r = $cmd('AUTH LOGIN');
        if ($code($r) !== 334) { fclose($fp); return [false, 'AUTH LOGIN refused: ' . trim($r)]; }
        $r = $cmd(base64_encode($o['user']));
        if ($code($r) !== 334) { fclose($fp); return [false, 'username refused: ' . trim($r)]; }
        $r = $cmd(base64_encode($o['pass']));
        // Never log the password itself; the server reply is enough to diagnose.
        if ($code($r) !== 235) { fclose($fp); return [false, 'authentication failed: ' . trim($r)]; }
    }

    $r = $cmd('MAIL FROM:<' . $o['from'] . '>');
    if ($code($r) !== 250) { fclose($fp); return [false, 'MAIL FROM refused: ' . trim($r)]; }

    foreach ((array)$o['to'] as $rcpt) {
        $r = $cmd('RCPT TO:<' . $rcpt . '>');
        if (!in_array($code($r), [250, 251], true)) {
            fclose($fp); return [false, "RCPT TO <{$rcpt}> refused: " . trim($r)];
        }
    }

    $r = $cmd('DATA');
    if ($code($r) !== 354) { fclose($fp); return [false, 'DATA refused: ' . trim($r)]; }

    // Dot-stuffing: a line consisting of a single "." would end the message early.
    $body = preg_replace('/^\./m', '..', $o['message']) . "\r\n.\r\n";

    // Write in a loop. One fwrite() was fine for a few KB of text, but on an
    // SSL socket a large write can return having sent only part of the
    // buffer. With a multi-megabyte CV attached that truncates the message,
    // the server waits for the rest, and the send times out with nothing
    // logged except "message rejected".
    $len = strlen($body);
    $off = 0;
    while ($off < $len) {
        $n = @fwrite($fp, substr($body, $off, 8192));
        if ($n === false || $n === 0) {
            fclose($fp);
            return [false, "write failed after {$off} of {$len} bytes"];
        }
        $off += $n;
    }
    $r = $read();
    if ($code($r) !== 250) { fclose($fp); return [false, 'message rejected: ' . trim($r)]; }

    $cmd('QUIT');
    fclose($fp);
    return [true, ''];
}

/** RFC 2047 so non-ASCII subjects and names survive. */
function mbd_header_encode(string $s): string
{
    return preg_match('/[\x80-\xFF]/', $s)
        ? '=?UTF-8?B?' . base64_encode($s) . '?='
        : $s;
}

// ─── Health check ────────────────────────────────────────────────────────────
// Open https://www.mybusinessdeals.co.uk/api/submit-lead.php?health in a
// browser after every deploy. It reports whether the mail config was found
// and whether any leads are waiting in the backlog. It never reveals the
// address, password or any lead content — only yes/no and a count.
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'GET' && isset($_GET['health'])) {
    $pending = is_dir($BACKLOG_DIR) ? count(glob($BACKLOG_DIR . '/*.json') ?: []) : 0;
    $smtpReady = ($config['SMTP_USER'] ?? '') !== '' && ($config['SMTP_PASS'] ?? '') !== '';
    http_response_code(200);
    echo json_encode([
        'ok'               => $smtpReady,
        'config'           => $configWhere,
        'smtp_configured'  => $smtpReady,
        'backlog_pending'  => $pending,
        'checked_at'       => gmdate('c'),
    ]);
    exit;
}

// ─── Method + origin ─────────────────────────────────────────────────────────
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    header('Access-Control-Allow-Origin: ' . $ALLOWED_ORIGIN);
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
    http_response_code(204);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(false, 'Method not allowed', 405);
}

// Same-origin only. Direct posts from elsewhere are rejected rather than
// silently accepted — this endpoint sends email, so it is worth protecting.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && rtrim($origin, '/') !== rtrim($ALLOWED_ORIGIN, '/')) {
    // Allow the apex domain as well as www.
    $apex = str_replace('://www.', '://', $ALLOWED_ORIGIN);
    if (rtrim($origin, '/') !== rtrim($apex, '/')) {
        logError('Blocked origin: ' . $origin);
        respond(false, 'Forbidden', 403);
    }
}

// ─── Input: accepts FormData (the fallback path) or JSON ─────────────────────
$data = $_POST;
if (empty($data)) {
    $raw = file_get_contents('php://input') ?: '';
    $decoded = json_decode($raw, true);
    if (is_array($decoded)) {
        $data = $decoded;
    }
}

if (empty($data)) {
    // When a request is bigger than post_max_size, PHP discards the WHOLE
    // body — fields and file — before this script runs, so it looks like an
    // empty submission. Tell the applicant what actually happened.
    $postMax = mbd_ini_bytes((string)ini_get('post_max_size'));
    $sentLen = (int)($_SERVER['CONTENT_LENGTH'] ?? 0);
    if ($postMax > 0 && $sentLen > $postMax) {
        respond(false, 'That file is too large to send. Please apply without the CV and email it to us instead.', 413);
    }
    respond(false, 'No data received', 400);
}

// ─── Honeypot ────────────────────────────────────────────────────────────────
// Bots fill the hidden `website` field; real users never see it. Return
// success so the bot does not retry or probe for the real validation.
if (!empty($data['website'])) {
    logError('Honeypot triggered from ' . ($_SERVER['REMOTE_ADDR'] ?? '?'));
    respond(true, 'Thanks');
}

// ─── Rate limiting ───────────────────────────────────────────────────────────
// A public endpoint that sends mail needs a throttle, or it burns your daily
// send quota and damages sender reputation.
//
// The window is only STARTED further down, once a submission has passed
// validation. It used to be marked here, which meant a visitor who mistyped
// their email address got a 400 and was then locked out while they corrected
// it — the form appeared broken to exactly the people trying hardest to use
// it. Ten seconds is enough to stop a double-click or a bot loop without
// being noticeable to a real person.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$throttleFile = sys_get_temp_dir() . '/mbd_lead_' . md5($ip);
if (file_exists($throttleFile) && (time() - (int)@filemtime($throttleFile)) < 10) {
    respond(false, 'Please wait a few seconds before submitting again.', 429);
}

// ─── Field contract — keep in sync with route.ts LEAD_FIELDS ─────────────────
$LEAD_FIELDS = [
    'source', 'name', 'fullName', 'businessName', 'email', 'phone', 'postcode',
    'message', 'service', 'businessType', 'bestTime', 'gdpr',
    'energyType', 'currentSupplier', 'contractEndDate', 'annualSpend',
    'meterNumber', 'usage',
    'wasteType', 'wasteFrequency', 'wasteSpend', 'wasteProvider', 'binSize',
    'coverNeeded', 'insProvider', 'renewalDate', 'turnover', 'employees',
    'broadbandType', 'broadbandNotes', 'currentSpeed',
    'partnerType', 'clientsRange', 'website2',
    // Careers (/careers/) — keep in sync with LeadPayload and route.ts.
    'roleType', 'ukBased', 'rightToWork', 'selfEmployedOk',
    'salesYears', 'salesBackground', 'commissionOnly',
    'hoursPerWeek', 'startDate',
];

$clean = [];
foreach ($LEAD_FIELDS as $field) {
    if (isset($data[$field]) && $data[$field] !== '') {
        // Trim, cap length, strip control characters.
        $raw = $data[$field];
        // Checkboxes arrive as true/"true"/"on"/"1" depending on the form.
        // "Marketing consent: 1" reads badly in a lead email; make it Yes/No.
        if (is_bool($raw)) {
            $v = $raw ? 'Yes' : 'No';
        } elseif (in_array($field, ['gdpr'], true)
            && in_array(strtolower((string)$raw), ['1', 'true', 'on', 'yes'], true)) {
            $v = 'Yes';
        } else {
            $v = is_scalar($raw) ? (string)$raw : json_encode($raw);
        }
        $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/u', '', trim($v));
        $clean[$field] = mbd_cut($v, 2000);
    }
}

// ─── Minimum viable lead ─────────────────────────────────────────────────────
$hasContact = !empty($clean['email']) || !empty($clean['phone']);
if (!$hasContact) {
    respond(false, 'Please provide an email address or phone number.', 400);
}

if (!empty($clean['email']) && !filter_var($clean['email'], FILTER_VALIDATE_EMAIL)) {
    respond(false, 'That email address does not look right.', 400);
}

// A job application is not a sales lead. They have different owners and
// different response times, so they get a different subject line and can be
// filtered apart in the inbox — and they must carry an email address, because
// that is where interview details and the contractor agreement get sent.
$isApplication = ($clean['source'] ?? '') === 'CareersPage';

if ($isApplication && empty($clean['email'])) {
    respond(false, 'Please add your email address.', 400);
}

// ─── Optional CV ─────────────────────────────────────────────────────────────
// Must match CV_MAX_BYTES in app/lib/submitLead.ts.
$CV_MAX_BYTES = 5 * 1024 * 1024;
$cv = null;

if ($isApplication && isset($_FILES['cv']) && is_array($_FILES['cv'])
    && (int)($_FILES['cv']['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE) {

    $f = $_FILES['cv'];
    $err = (int)$f['error'];

    // The real ceiling is whichever is lower: our 5 MB, or the host's
    // upload_max_filesize. Quote that number, not a guess.
    $hostMax = mbd_ini_bytes((string)ini_get('upload_max_filesize'));
    $limit = ($hostMax > 0) ? min($CV_MAX_BYTES, $hostMax) : $CV_MAX_BYTES;
    $limitMb = rtrim(rtrim(number_format($limit / 1048576, 1), '0'), '.');

    if ($err === UPLOAD_ERR_INI_SIZE || $err === UPLOAD_ERR_FORM_SIZE
        || (int)$f['size'] > $limit) {
        respond(false, "That CV is over {$limitMb} MB. Please send a smaller file, or apply without it and email it to us.", 400);
    }
    if ($err !== UPLOAD_ERR_OK || !is_uploaded_file((string)$f['tmp_name'])) {
        logError('CV upload failed, PHP upload error ' . $err);
        respond(false, 'Your CV did not upload properly. Please try again, or apply without it.', 400);
    }

    $bytes = (string)file_get_contents((string)$f['tmp_name']);

    // Identify the file by its first bytes. The extension and the browser's
    // Content-Type are both whatever the sender says they are.
    if (strncmp($bytes, '%PDF', 4) === 0) {
        $ext = 'pdf';  $mime = 'application/pdf';
    } elseif (strncmp($bytes, "PK\x03\x04", 4) === 0 && strpos($bytes, 'word/') !== false) {
        // .docx is a zip; the word/ folder separates it from any other zip.
        $ext = 'docx'; $mime = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
    } elseif (strncmp($bytes, "\xD0\xCF\x11\xE0\xA1\xB1\x1A\xE1", 8) === 0) {
        $ext = 'doc';  $mime = 'application/msword';
    } else {
        respond(false, 'Please upload your CV as a PDF or Word document.', 400);
    }

    // Name the attachment after the applicant so it is findable in the inbox:
    // "CV - Jane Smith.pdf". Only plain characters survive; anything else is
    // dropped rather than encoded, so the header can never be malformed.
    $who = $clean['fullName'] ?? $clean['name'] ?? 'Applicant';
    $safe = trim((string)preg_replace('/[^A-Za-z0-9 ._-]/', '', $who));
    $safe = $safe !== '' ? mbd_cut($safe, 60) : 'Applicant';

    $cv = [
        'name'  => "CV - {$safe}.{$ext}",
        'mime'  => $mime,
        'data'  => $bytes,
        'kb'    => (int)ceil(strlen($bytes) / 1024),
    ];
}

// ─── Build the emails ────────────────────────────────────────────────────────
// Every value is escaped. Without this, anyone could submit HTML — including
// a link — that renders inside an email arriving from your own domain. That
// is a phishing vector pointed at your own team (and, for the confirmation,
// at whatever address the visitor typed).
function esc(string $s): string
{
    return htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

// Valid submission — start the throttle window now, not before validation.
@touch($throttleFile);

$LABELS = [
    'source' => 'Form', 'name' => 'Name', 'fullName' => 'Name',
    'businessName' => 'Business', 'email' => 'Email', 'phone' => 'Phone',
    'postcode' => 'Postcode', 'message' => 'Message', 'service' => 'Service',
    'businessType' => 'Business type', 'bestTime' => 'Best time to call',
    'gdpr' => 'Marketing consent',
    'energyType' => 'Fuel', 'currentSupplier' => 'Current supplier',
    'contractEndDate' => 'Contract end date', 'annualSpend' => 'Annual spend',
    'meterNumber' => 'Meter number', 'usage' => 'Annual usage',
    'wasteType' => 'Waste type', 'wasteFrequency' => 'Collection frequency',
    'wasteSpend' => 'Current waste spend', 'wasteProvider' => 'Current carrier',
    'binSize' => 'Bin size',
    'coverNeeded' => 'Cover needed', 'insProvider' => 'Current insurer',
    'renewalDate' => 'Renewal date', 'turnover' => 'Turnover',
    'employees' => 'Employees',
    'broadbandType' => 'Connection type', 'broadbandNotes' => 'Notes',
    'currentSpeed' => 'Current speed',
    'partnerType' => 'Partner type', 'clientsRange' => 'Client volume',
    'roleType' => 'Role applied for', 'ukBased' => 'UK based',
    'rightToWork' => 'Right to work in the UK',
    'selfEmployedOk' => 'OK with self-employed commission-only',
    'salesYears' => 'Years in sales', 'salesBackground' => 'Sales background',
    'commissionOnly' => 'Worked commission-only before',
    'hoursPerWeek' => 'Hours per week available', 'startDate' => 'Could start',
];

// ── Brand ────────────────────────────────────────────────────────────────────
// Taken from the live site's CSS (#0057C2 primary, #00214D navy, #00C48C
// accent) and logo.png (cream wordmark, bold "mybusiness" + light "deals").
// The wordmark is set as live text, not an image: Outlook and many corporate
// inboxes block images by default, and a broken-image header looks worse
// than no header at all.
const MBD_BLUE  = '#0057C2';
const MBD_NAVY  = '#00214D';
const MBD_GREEN = '#00C48C';
const MBD_CREAM = '#F2F3E5';
const MBD_INK   = '#1A1A2E';
const MBD_MUTED = '#5A6275';
const MBD_LINE  = '#E4E8EF';
const MBD_BG    = '#F3F5F9';
const MBD_TINT  = '#EEF4FC';
const MBD_FONT  = "'DM Sans',Arial,Helvetica,sans-serif";
const MBD_SITE  = 'https://www.mybusinessdeals.co.uk';

// Companies Act 2006 / Company Regulations 2008: business email must carry
// the company name, number, place of registration and registered office.
// Kept identical to the site footer (components/Footer.tsx, lib/site.ts).
const MBD_LEGAL = 'mybusinessdeals is a trading name of My Energy Deals Ltd, '
    . 'registered in England &amp; Wales, company no. 15509088. Registered office: '
    . '5 Liberty Court, Farnworth, Bolton, Greater Manchester BL4 9HW. '
    . 'ICO registration ZB724251.';

/** The whole branded frame: preheader, header band, white card, footer. */
function mbd_email_shell(string $title, string $preheader, string $inner, string $footerNote): string
{
    $f = MBD_FONT;
    // Padding after the preheader stops clients pulling body text into the
    // inbox preview line.
    $pad = str_repeat('&#8199;&#65279;&#847; ', 40);
    return '<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8">'
        . '<meta name="viewport" content="width=device-width,initial-scale=1">'
        . '<meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light">'
        . '<title>' . esc($title) . '</title></head>'
        . '<body style="margin:0;padding:0;background:' . MBD_BG . ';-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%">'
        . '<div style="display:none;max-height:0;max-width:0;overflow:hidden;opacity:0;mso-hide:all;font-size:1px;line-height:1px;color:' . MBD_BG . '">'
        . esc($preheader) . $pad . '</div>'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:' . MBD_BG . '">'
        . '<tr><td align="center" style="padding:28px 12px">'
        . '<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px">'
        // Header band with the wordmark.
        . '<tr><td bgcolor="' . MBD_BLUE . '" style="background:' . MBD_BLUE . ';border-radius:14px 14px 0 0;padding:26px 32px">'
        . '<a href="' . MBD_SITE . '/" style="text-decoration:none;font-family:' . $f . ';font-size:26px;line-height:30px;letter-spacing:-0.3px;color:' . MBD_CREAM . '">'
        . '<span style="font-weight:800;color:' . MBD_CREAM . '">mybusiness</span>'
        . '<span style="font-weight:400;color:' . MBD_CREAM . '">deals</span></a>'
        . '</td></tr>'
        // Thin accent rule — the site's green.
        . '<tr><td bgcolor="' . MBD_GREEN . '" style="background:' . MBD_GREEN . ';height:4px;line-height:4px;font-size:0">&nbsp;</td></tr>'
        // Card.
        . '<tr><td bgcolor="#FFFFFF" style="background:#FFFFFF;border-radius:0 0 14px 14px;padding:34px 32px 30px;'
        . 'font-family:' . $f . ';font-size:15px;line-height:24px;color:' . MBD_INK . '">'
        . $inner
        . '</td></tr>'
        // Footer.
        . '<tr><td align="center" style="padding:22px 28px 6px;font-family:' . $f . ';font-size:12px;line-height:19px;color:' . MBD_MUTED . '">'
        . $footerNote
        . '<p style="margin:12px 0 0">'
        . '<a href="' . MBD_SITE . '/" style="color:' . MBD_BLUE . ';text-decoration:none;font-weight:700;white-space:nowrap">mybusinessdeals.co.uk</a>'
        . '&nbsp;&nbsp;·&nbsp;&nbsp;<a href="tel:+441614702343" style="color:' . MBD_MUTED . ';text-decoration:none;white-space:nowrap">0161 470 2343</a>'
        . '&nbsp;&nbsp;·&nbsp;&nbsp;<a href="mailto:hello@mybusinessdeals.co.uk" style="color:' . MBD_MUTED . ';text-decoration:none;white-space:nowrap">hello@mybusinessdeals.co.uk</a></p>'
        . '<p style="margin:12px 0 0;font-size:11px;line-height:17px;color:#8A90A0">' . MBD_LEGAL . '</p>'
        . '</td></tr>'
        . '</table></td></tr></table></body></html>';
}

/** A "bulletproof" button: a coloured table cell, so it survives Outlook. */
function mbd_button(string $href, string $label, string $bg, string $fg = '#FFFFFF', string $border = ''): string
{
    $b = $border !== '' ? 'border:1px solid ' . $border . ';' : '';
    return '<td bgcolor="' . $bg . '" style="background:' . $bg . ';border-radius:8px;' . $b . '">'
        . '<a href="' . esc($href) . '" style="display:inline-block;padding:12px 22px;font-family:' . MBD_FONT . ';'
        . 'font-size:14px;line-height:18px;font-weight:700;color:' . $fg . ';text-decoration:none;border-radius:8px">'
        . esc($label) . '</a></td>';
}

/** Label / value table. $pairs = [[label, value], ...] — values are escaped here. */
function mbd_detail_table(array $pairs): string
{
    $rows = '';
    $last = count($pairs) - 1;
    foreach (array_values($pairs) as $i => [$label, $value]) {
        $line = $i < $last ? 'border-bottom:1px solid ' . MBD_LINE . ';' : '';
        $rows .= '<tr>'
            . '<td valign="top" style="padding:11px 14px;' . $line . 'width:38%;font-size:13px;line-height:19px;color:' . MBD_MUTED . '">' . esc($label) . '</td>'
            . '<td valign="top" style="padding:11px 14px;' . $line . 'font-size:14px;line-height:20px;color:' . MBD_INK . ';font-weight:600;word-break:break-word">'
            . nl2br(esc($value)) . '</td></tr>';
    }
    return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" '
        . 'style="border:1px solid ' . MBD_LINE . ';border-radius:10px;border-collapse:separate;font-family:' . MBD_FONT . '">'
        . $rows . '</table>';
}

function mbd_badge(string $text, string $bg, string $fg): string
{
    return '<span style="display:inline-block;background:' . $bg . ';color:' . $fg . ';font-size:11px;line-height:11px;'
        . 'font-weight:800;letter-spacing:1.4px;text-transform:uppercase;padding:7px 10px;border-radius:999px">'
        . esc($text) . '</span>';
}

/** A friendly first name for a greeting: letters, hyphens and apostrophes only. */
function mbd_first_name(string $full): string
{
    $first = (string)preg_replace("/[^\\p{L}'\\-]/u", '', (string)strtok(trim($full), " \t"));
    if ($first === '' || strlen($first) > 30) return '';
    return function_exists('mb_convert_case') ? mb_convert_case($first, MB_CASE_TITLE, 'UTF-8') : ucfirst($first);
}

/**
 * Assemble a MIME message. Plain text first, HTML second — clients render the
 * last part they understand, and a text part keeps spam filters happy. With an
 * attachment, that pair is wrapped in multipart/mixed alongside it.
 * Returns ['headers' => string[], 'body' => string].
 */
function mbd_mime(array $o): array
{
    $alt = 'mbd_' . bin2hex(random_bytes(12));
    $altBody = "--{$alt}\r\n"
        . "Content-Type: text/plain; charset=UTF-8\r\n"
        . "Content-Transfer-Encoding: base64\r\n\r\n"
        . chunk_split(base64_encode($o['plain']), 76, "\r\n")
        . "--{$alt}\r\n"
        . "Content-Type: text/html; charset=UTF-8\r\n"
        . "Content-Transfer-Encoding: base64\r\n\r\n"
        . chunk_split(base64_encode($o['html']), 76, "\r\n")
        . "--{$alt}--\r\n";

    $att = $o['attachment'] ?? null;
    if ($att) {
        $mixed = 'mbdm_' . bin2hex(random_bytes(12));
        $contentType = 'multipart/mixed; boundary="' . $mixed . '"';
        $body = "--{$mixed}\r\n"
            . 'Content-Type: multipart/alternative; boundary="' . $alt . "\"\r\n\r\n"
            . $altBody . "\r\n"
            . "--{$mixed}\r\n"
            . 'Content-Type: ' . $att['mime'] . '; name="' . $att['name'] . "\"\r\n"
            . "Content-Transfer-Encoding: base64\r\n"
            . 'Content-Disposition: attachment; filename="' . $att['name'] . "\"\r\n\r\n"
            . chunk_split(base64_encode($att['data']), 76, "\r\n")
            . "--{$mixed}--\r\n";
    } else {
        $contentType = 'multipart/alternative; boundary="' . $alt . '"';
        $body = $altBody;
    }

    $headers = [
        'From: ' . mbd_header_encode($o['from_name']) . ' <' . $o['from_email'] . '>',
        'To: ' . $o['to'],
        'Subject: ' . mbd_header_encode($o['subject']),
        'Date: ' . date('r'),
        'Message-ID: <' . bin2hex(random_bytes(10)) . '@' . ($_SERVER['SERVER_NAME'] ?? 'mybusinessdeals.co.uk') . '>',
        'MIME-Version: 1.0',
        'Content-Type: ' . $contentType,
    ];
    if (!empty($o['reply_to'])) {
        $headers[] = 'Reply-To: ' . $o['reply_to'];
    }
    foreach ($o['extra_headers'] ?? [] as $h) {
        $headers[] = $h;
    }
    return ['headers' => $headers, 'body' => $body];
}

// ── Shared facts about this submission ───────────────────────────────────────
$receivedUk = (new DateTimeImmutable('now', new DateTimeZone('Europe/London')))->format('D j M Y, H:i');
$fullName   = $clean['fullName'] ?? $clean['name'] ?? '';
$firstName  = mbd_first_name($fullName);
$who        = $clean['businessName'] ?? ($fullName !== '' ? $fullName : 'New enquiry');
$telHref    = !empty($clean['phone']) ? 'tel:' . preg_replace('/[^0-9+]/', '', $clean['phone']) : '';

// How each careers role reads in a sentence.
$ROLE_PHRASE = [
    'Field sales' => 'our field sales role',
    'Telesales'   => 'our telesales role',
    'Either'      => 'a sales role with us (field or telesales)',
];
$roleRaw    = $clean['roleType'] ?? 'Either';
$rolePhrase = $ROLE_PHRASE[$roleRaw] ?? 'a role with us';
$roleLabel  = $roleRaw === 'Either' ? 'Sales — field or telesales' : $roleRaw;

// ── 1. Team notification ─────────────────────────────────────────────────────
if ($isApplication) {
    $subject = '[APPLICATION] ' . mbd_cut($roleRaw === 'Either' ? 'Sales role' : $roleRaw, 40)
        . ' - ' . mbd_cut($fullName !== '' ? $fullName : 'Applicant', 60);
} else {
    $subject = 'New lead: ' . mbd_cut($who, 60)
        . (isset($clean['source']) ? ' (' . mbd_cut($clean['source'], 30) . ')' : '');
}

// Shown in the hero, so left out of the detail table below.
$heroKeys = ['source', 'name', 'fullName', 'email', 'phone'];
if ($isApplication) {
    // The careers form sends the role twice (service mirrors roleType).
    $heroKeys = array_merge($heroKeys, ['roleType', 'service']);
} else {
    $heroKeys[] = 'businessName';
}

$detailPairs = [];
$plain = '';
foreach ($clean as $k => $v) {
    $label = $LABELS[$k] ?? $k;
    $plain .= $label . ': ' . $v . "\n";
    if (!in_array($k, $heroKeys, true)) {
        $detailPairs[] = [$label, $v];
    }
}
if (!empty($clean['email'])) $detailPairs = array_merge([['Email', $clean['email']]], $detailPairs);
if (!empty($clean['phone'])) $detailPairs = array_merge([['Phone', $clean['phone']]], $detailPairs);
if (!$isApplication && !empty($clean['businessName']) && $fullName !== '') {
    $detailPairs = array_merge([['Contact', $fullName]], $detailPairs);
}

if ($isApplication) {
    $cvLine = $cv ? "Attached - {$cv['name']} ({$cv['kb']} KB)" : 'Not provided';
    $plain .= 'CV: ' . $cvLine . "\n";
    $badge   = mbd_badge('Job application', '#E0F8F0', '#007A57');
    $heading = $fullName !== '' ? $fullName : 'New applicant';
    $sub     = 'Applied for <strong style="color:' . MBD_INK . '">' . esc($roleLabel) . '</strong>';
    $replySubject = 'Your application to mybusinessdeals';
} else {
    $badge   = mbd_badge('New enquiry', MBD_TINT, MBD_BLUE);
    $heading = $who;
    $bits    = [];
    if (!empty($clean['service'])) $bits[] = esc($clean['service']);
    if (!empty($clean['source']))  $bits[] = 'via ' . esc($clean['source']);
    $sub     = implode(' &nbsp;·&nbsp; ', $bits);
    $replySubject = 'Your enquiry with mybusinessdeals';
}

// Action buttons: reply and call, one tap each from a phone.
$btns = '';
if (!empty($clean['email'])) {
    $btns .= mbd_button('mailto:' . $clean['email'] . '?subject=' . rawurlencode($replySubject),
        $firstName !== '' ? "Email {$firstName}" : 'Reply by email', MBD_BLUE);
    $btns .= '<td style="width:10px;font-size:0">&nbsp;</td>';
}
if ($telHref !== '') {
    $btns .= mbd_button($telHref, 'Call ' . $clean['phone'], '#FFFFFF', MBD_BLUE, '#B9CFEE');
}
$btnRow = $btns !== ''
    ? '<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:22px 0 0"><tr>' . $btns . '</tr></table>'
    : '';

$cvBox = '';
if ($isApplication) {
    $cvBox = $cv
        ? '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:22px 0 0"><tr>'
          . '<td style="background:#E0F8F0;border-radius:10px;padding:13px 16px;font-size:14px;line-height:20px;color:#065F46">'
          . '<strong>CV attached</strong> &nbsp;' . esc($cv['name']) . ' &nbsp;<span style="color:#3F8F74">(' . $cv['kb'] . ' KB)</span>'
          . '</td></tr></table>'
        : '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:22px 0 0"><tr>'
          . '<td style="background:#FFF6E0;border-radius:10px;padding:13px 16px;font-size:14px;line-height:20px;color:#7A5300">'
          . '<strong>No CV</strong> &nbsp;The applicant chose not to attach one. Ask for it when you reply if you need it.'
          . '</td></tr></table>';
}

$teamInner = $badge
    . '<h1 style="margin:16px 0 4px;font-family:' . MBD_FONT . ';font-size:26px;line-height:32px;font-weight:800;color:' . MBD_INK . '">'
    . esc($heading) . '</h1>'
    . ($sub !== '' ? '<p style="margin:0;font-size:15px;line-height:22px;color:' . MBD_MUTED . '">' . $sub . '</p>' : '')
    . $btnRow
    . $cvBox
    . '<p style="margin:30px 0 10px;font-size:12px;line-height:12px;font-weight:800;letter-spacing:1.4px;text-transform:uppercase;color:' . MBD_MUTED . '">Details</p>'
    . mbd_detail_table($detailPairs)
    . '<p style="margin:22px 0 0;font-size:12px;line-height:18px;color:' . MBD_MUTED . '">'
    . 'Received ' . esc($receivedUk) . ' UK time'
    . (!empty($clean['source']) ? ' &nbsp;·&nbsp; Form: ' . esc($clean['source']) : '')
    . ' &nbsp;·&nbsp; IP ' . esc($ip) . '</p>';

$teamFooter = $isApplication && $APPLICANT_CONFIRMATION
    ? '<p style="margin:0">The applicant has been sent an automatic confirmation. Hitting reply on this email goes straight to them.</p>'
    : '<p style="margin:0">Sent by the website form. Hitting reply on this email goes straight to the enquirer.</p>';

$teamHtml = mbd_email_shell(
    $subject,
    $isApplication
        ? 'New application for ' . $roleLabel . ($cv ? ' — CV attached' : ' — no CV')
        : 'New enquiry' . (!empty($clean['service']) ? ' about ' . $clean['service'] : '') . ' from the website',
    $teamInner,
    $teamFooter
);

$teamPlain = ($isApplication ? "New job application - mybusinessdeals website\n" : "New enquiry - mybusinessdeals website\n")
    . str_repeat('-', 48) . "\n" . $plain
    . str_repeat('-', 48) . "\nReceived {$receivedUk} UK time from {$ip}\n";

$teamMime = mbd_mime([
    'from_name'  => $FROM_NAME,
    'from_email' => $FROM_EMAIL,
    'to'         => $NOTIFY_EMAIL,
    'subject'    => $subject,
    'plain'      => $teamPlain,
    'html'       => $teamHtml,
    // Hitting reply should go straight to the enquirer.
    'reply_to'   => $clean['email'] ?? '',
    'attachment' => $cv,
]);
$headers  = $teamMime['headers'];
$mimeBody = $teamMime['body'];
$message  = implode("\r\n", $headers) . "\r\n\r\n" . $mimeBody;

// ── 2. Applicant confirmation (built now, sent after the response) ──────────
$ackMessage = null;
if ($isApplication && $APPLICANT_CONFIRMATION && !empty($clean['email'])) {
    $hello = $firstName !== '' ? "Hi {$firstName}," : 'Hello,';

    $summary = [
        ['Role', $roleLabel],
        ['Name', $fullName !== '' ? $fullName : '—'],
        ['Email', $clean['email']],
    ];
    if (!empty($clean['phone'])) $summary[] = ['Phone', $clean['phone']];
    $summary[] = ['CV', $cv ? 'Received — ' . $cv['name'] : 'Not included'];

    $step = function (string $n, string $title, string $text): string {
        return '<tr><td valign="top" style="padding:0 14px 18px 0;width:34px">'
            . '<div style="width:30px;height:30px;line-height:30px;border-radius:50%;background:' . MBD_TINT . ';color:' . MBD_BLUE . ';'
            . 'font-family:' . MBD_FONT . ';font-size:14px;font-weight:800;text-align:center">' . $n . '</div></td>'
            . '<td valign="top" style="padding:3px 0 18px;font-family:' . MBD_FONT . ';font-size:15px;line-height:23px;color:' . MBD_INK . '">'
            . '<strong>' . $title . '</strong><br><span style="color:' . MBD_MUTED . '">' . $text . '</span></td></tr>';
    };

    $ackInner = mbd_badge('Application received', '#E0F8F0', '#007A57')
        . '<h1 style="margin:16px 0 18px;font-family:' . MBD_FONT . ';font-size:26px;line-height:32px;font-weight:800;color:' . MBD_INK . '">'
        . 'Thanks for applying' . ($firstName !== '' ? ', ' . esc($firstName) : '') . '.</h1>'
        . '<p style="margin:0 0 14px">' . esc($hello) . '</p>'
        . '<p style="margin:0 0 14px">Your application for ' . esc($rolePhrase) . ' has reached our team. '
        . 'Every application is read by a person, not filtered out by software.</p>'
        . '<p style="margin:26px 0 10px;font-size:12px;line-height:12px;font-weight:800;letter-spacing:1.4px;text-transform:uppercase;color:' . MBD_MUTED . '">What you sent us</p>'
        . mbd_detail_table($summary)
        . (!$cv ? '<p style="margin:10px 0 0;font-size:13px;line-height:20px;color:' . MBD_MUTED . '">'
            . 'No CV? That\'s fine. If you\'d like to add one, just reply to this email with it attached.</p>' : '')
        . '<p style="margin:30px 0 14px;font-size:12px;line-height:12px;font-weight:800;letter-spacing:1.4px;text-transform:uppercase;color:' . MBD_MUTED . '">What happens next</p>'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">'
        . $step('1', 'We review your application',
            'We aim to get back to shortlisted applicants within ' . $REVIEW_DAYS . ' working days.')
        . $step('2', 'Shortlisted? We\'ll email you',
            'We\'ll contact you from <a href="mailto:hello@mybusinessdeals.co.uk" style="color:' . MBD_BLUE . ';text-decoration:none;font-weight:700">hello@mybusinessdeals.co.uk</a> '
            . 'to arrange a short introductory call. Add us to your contacts so we don\'t end up in your junk folder.')
        . $step('3', 'A conversation, not an interrogation',
            'We\'ll talk you through the role, how the work and commission are structured, and answer your questions.')
        . '</table>'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 0"><tr>'
        . '<td style="background:' . MBD_TINT . ';border-radius:10px;padding:16px 18px;font-size:14px;line-height:21px;color:' . MBD_NAVY . '">'
        . '<strong>Spotted a mistake, or want to add something?</strong><br>'
        . 'Reply to this email. It comes straight to our team.</td></tr></table>'
        . '<p style="margin:28px 0 0">Best wishes,<br><strong>The mybusinessdeals team</strong></p>';

    $ackFooter = '<p style="margin:0">You\'re receiving this because you applied at '
        . '<a href="' . MBD_SITE . '/careers/" style="color:' . MBD_MUTED . '">mybusinessdeals.co.uk/careers</a>. '
        . 'We use your details only to assess your application. See our '
        . '<a href="' . MBD_SITE . '/privacy/" style="color:' . MBD_MUTED . '">privacy policy</a>.</p>';

    $ackSubject = 'We\'ve received your application - mybusinessdeals';

    $ackPlain = $hello . "\n\n"
        . "Thanks for applying for {$rolePhrase}. Your application has reached our team, and every application is read by a person.\n\n"
        . "WHAT YOU SENT US\n";
    foreach ($summary as [$l, $v]) $ackPlain .= "  {$l}: {$v}\n";
    if (!$cv) $ackPlain .= "\nNo CV? That's fine. If you'd like to add one, reply to this email with it attached.\n";
    $ackPlain .= "\nWHAT HAPPENS NEXT\n"
        . "  1. We review your application. We aim to get back to shortlisted applicants within {$REVIEW_DAYS} working days.\n"
        . "  2. If you're shortlisted, we'll email you from hello@mybusinessdeals.co.uk to arrange a short introductory call.\n"
        . "     Add us to your contacts so we don't end up in your junk folder.\n"
        . "  3. On the call we'll talk you through the role, how the work and commission are structured, and answer your questions.\n\n"
        . "Spotted a mistake or want to add something? Just reply to this email.\n\n"
        . "Best wishes,\nThe mybusinessdeals team\n\n"
        . "--\nmybusinessdeals.co.uk | 0161 470 2343 | hello@mybusinessdeals.co.uk\n"
        . html_entity_decode(MBD_LEGAL, ENT_QUOTES, 'UTF-8') . "\n"
        . "You're receiving this because you applied at mybusinessdeals.co.uk/careers.\n";

    $ackMime = mbd_mime([
        'from_name'  => $CAREERS_FROM_NAME,
        'from_email' => $FROM_EMAIL,
        'to'         => $clean['email'],
        'subject'    => $ackSubject,
        'plain'      => $ackPlain,
        'html'       => mbd_email_shell($ackSubject, 'Your application is in. Here\'s what happens next.', $ackInner, $ackFooter),
        'reply_to'   => $NOTIFY_EMAIL,
        // RFC 3834: marks it as automatic, so the applicant's own
        // out-of-office cannot start a reply loop with the team inbox.
        'extra_headers' => ['Auto-Submitted: auto-replied', 'X-Auto-Response-Suppress: All'],
    ]);
    $ackMessage = implode("\r\n", $ackMime['headers']) . "\r\n\r\n" . $ackMime['body'];
}

// ─── Send: authenticated SMTP first, mail() as a fallback ────────────────────
$sent = false;
$smtpWorked = false;   // the applicant confirmation only ever goes out over SMTP

if ($SMTP_USER !== '' && $SMTP_PASS !== '') {
    [$ok, $err] = mbd_smtp_send([
        'host' => $SMTP_HOST, 'port' => $SMTP_PORT, 'secure' => $SMTP_SECURE,
        'user' => $SMTP_USER, 'pass' => $SMTP_PASS,
        'from' => $FROM_EMAIL, 'to' => [$NOTIFY_EMAIL],
        'message' => $message,
    ]);
    $sent = $ok;
    $smtpWorked = $ok;
    if (!$ok) {
        logError('SMTP failed: ' . $err);
    }
} else {
    logError('SMTP_USER / SMTP_PASS not set (config: ' . $configWhere . ') - trying mail() instead');
}

// Unauthenticated and far more likely to be filtered, but a lead in the spam
// folder still beats a lead that never left the server.
if (!$sent) {
    $mailHeaders = [];
    foreach ($headers as $h) {
        if (stripos($h, 'To: ') === 0 || stripos($h, 'Subject: ') === 0) continue;
        $mailHeaders[] = $h;
    }
    $sent = @mail($NOTIFY_EMAIL, mbd_header_encode($subject), $mimeBody,
        implode("\r\n", $mailHeaders));
    if (!$sent) {
        logError('mail() fallback also failed. Lead: ' . json_encode($clean));
    }
}

// ─── Last resort: never lose the lead ────────────────────────────────────────
// If neither route could send, write the submission (and any CV) to the
// private backlog folder above the web root. A lead or an application that
// is safely on disk is not a failure from the visitor's point of view, so
// they get the normal thank-you — and ?health shows the pending count, which
// is how it gets noticed and followed up.
//
// Only if the backlog ALSO cannot be written does the visitor see an error.
// It is never written inside the web root: these files contain names, phone
// numbers and CVs, and anything under public_html can be downloaded.
if (!$sent) {
    $saved = false;
    if (!is_dir($BACKLOG_DIR)) {
        @mkdir($BACKLOG_DIR, 0750, true);
    }
    if (is_dir($BACKLOG_DIR) && is_writable($BACKLOG_DIR)) {
        // Belt and braces, in case the folder is ever moved under the web root.
        $ht = $BACKLOG_DIR . '/.htaccess';
        if (!is_file($ht)) {
            @file_put_contents($ht, "Require all denied\nDeny from all\n");
        }
        $stem = gmdate('Ymd-His') . '-' . bin2hex(random_bytes(4));
        $record = $clean + [
            'receivedAt' => gmdate('c'),
            'ip'         => $ip,
            'cvFile'     => $cv ? "{$stem}-{$cv['name']}" : null,
            'reason'     => 'email could not be sent (config: ' . $configWhere . ')',
        ];
        $ok = @file_put_contents($BACKLOG_DIR . "/{$stem}.json",
            json_encode($record, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX);
        if ($ok !== false && $cv) {
            $ok = @file_put_contents($BACKLOG_DIR . "/{$stem}-{$cv['name']}", $cv['data'], LOCK_EX);
        }
        $saved = $ok !== false;
    }
    if (!$saved) {
        logError('Backlog write also failed for: ' . json_encode($clean));
        respond(false, 'Sorry, something went wrong. Please call 0161 470 2343.', 502);
    }
    logError('Lead saved to backlog (email failed): ' . ($clean['source'] ?? '?'));
    respond(true, 'Thanks - we will be in touch.');
}

// ─── The visitor is done: answer now, keep working afterwards ───────────────
// The lead is safely with the team, so the browser gets its "thanks" here.
// The connection is then closed and the slower extras — the applicant
// confirmation and the sheet mirror — run without the visitor waiting.
// (LiteSpeed and PHP-FPM both support this; anywhere else, the response
// simply arrives once the extras finish, which is still correct.)
ignore_user_abort(true);
http_response_code(200);
$out = json_encode(['success' => true, 'message' => 'Thanks - we will be in touch.']);
header('Content-Length: ' . strlen((string)$out));
header('Connection: close');
echo $out;
if (function_exists('litespeed_finish_request')) {
    litespeed_finish_request();
} elseif (function_exists('fastcgi_finish_request')) {
    fastcgi_finish_request();
} else {
    @ob_end_flush();
    @flush();
}

// ─── Applicant confirmation ──────────────────────────────────────────────────
// Only over authenticated SMTP (mail() from this host fails the domain's
// SPF/DMARC and would land in junk — worse than not sending), and at most
// once per address every 6 hours: anyone can type any address into a public
// form, and this must not become a way to fill a stranger's inbox.
if ($ackMessage !== null && $smtpWorked) {
    $ackMark = sys_get_temp_dir() . '/mbd_ack_' . md5(strtolower($clean['email']));
    if (file_exists($ackMark) && (time() - (int)@filemtime($ackMark)) < 6 * 3600) {
        logError('Confirmation skipped (sent to this address within 6h)');
    } else {
        [$ok, $err] = mbd_smtp_send([
            'host' => $SMTP_HOST, 'port' => $SMTP_PORT, 'secure' => $SMTP_SECURE,
            'user' => $SMTP_USER, 'pass' => $SMTP_PASS,
            'from' => $FROM_EMAIL, 'to' => [$clean['email']],
            'message' => $ackMessage,
        ]);
        if ($ok) {
            @touch($ackMark);
        } else {
            logError('Applicant confirmation failed: ' . $err);
        }
    }
}

// ─── Optional Google Sheet mirror. Never blocks the lead. ────────────────────
if ($GOOGLE_SHEET_WEBHOOK !== '') {
    $sheetCtx = stream_context_create(['http' => [
        'method'  => 'POST',
        'header'  => 'Content-Type: application/json',
        'content' => json_encode($clean + ['receivedAt' => gmdate('c')]),
        'timeout' => 8,
        'ignore_errors' => true,
    ]]);
    if (@file_get_contents($GOOGLE_SHEET_WEBHOOK, false, $sheetCtx) === false) {
        logError('Sheet webhook failed');
    }
}
exit;