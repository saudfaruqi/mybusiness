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
 *   1. Authenticated SMTP  — your real Hostinger mailbox. Authenticated, so
 *      it passes SPF/DKIM and lands in inboxes.
 *   2. PHP mail()          — only if SMTP fails. Unauthenticated and often
 *      filtered as spam. A safety net, not a plan.
 *
 * Hostinger settings (hPanel -> Emails -> Email Accounts -> Configuration):
 *   host: smtp.hostinger.com
 *   port: 465 with SMTP_SECURE 'ssl'   (recommended)
 *      or 587 with SMTP_SECURE 'tls'
 *   user: the FULL email address, e.g. website@mybusinessdeals.co.uk
 *   pass: that mailbox's password
 *
 * FROM_EMAIL must be the SAME mailbox as SMTP_USER. Sending "from" an address
 * you have not authenticated as is the most common cause of a rejected send.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * SETUP — three steps, all required
 *
 *  1. Copy config.sample.php to config.php in this same folder and fill it in.
 *     config.php must NEVER be committed: it holds your Resend API key.
 *
 *  2. In Hostinger's file manager, confirm PHP is enabled for the domain
 *     (hPanel → Website → PHP Configuration). PHP 8.0+ recommended.
 *
 *  3. Submit the contact form on the live site once and check the email
 *     arrives. If it does not, set DEBUG_LOG to true in config.php and read
 *     lead-errors.log in this folder.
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
$configPath = __DIR__ . '/config.php';
$config = file_exists($configPath) ? require $configPath : [];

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
    $ext = '';
    $mime = '';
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

// ─── Build the notification email ────────────────────────────────────────────
// Every value is escaped. Without this, anyone could submit HTML — including
// a link — that renders inside an email arriving from your own domain. That
// is a phishing vector pointed at your own team.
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

$rows = ''; $plain = '';
foreach ($clean as $k => $v) {
    $label = $LABELS[$k] ?? $k;
    $rows .= '<tr>'
        . '<td style="padding:8px 12px;border-bottom:1px solid #E4E8EF;color:#4A4A5E;'
        . 'font-size:13px;white-space:nowrap;vertical-align:top">' . esc($label) . '</td>'
        . '<td style="padding:8px 12px;border-bottom:1px solid #E4E8EF;color:#1A1A2E;'
        . 'font-size:13px;font-weight:600">' . nl2br(esc($v)) . '</td>'
        . '</tr>';
    $plain .= $label . ': ' . $v . "\n";
}

if ($isApplication) {
    $cvLine = $cv ? "Attached - {$cv['name']} ({$cv['kb']} KB)" : 'Not provided';
    $rows .= '<tr>'
        . '<td style="padding:8px 12px;border-bottom:1px solid #E4E8EF;color:#4A4A5E;'
        . 'font-size:13px;white-space:nowrap;vertical-align:top">CV</td>'
        . '<td style="padding:8px 12px;border-bottom:1px solid #E4E8EF;color:#1A1A2E;'
        . 'font-size:13px;font-weight:600">' . esc($cvLine) . '</td>'
        . '</tr>';
    $plain .= 'CV: ' . $cvLine . "\n";
}

$who = $clean['businessName'] ?? $clean['name'] ?? $clean['fullName'] ?? 'New enquiry';

// $isApplication is set above, alongside the CV checks.
if ($isApplication) {
    $applicantName = $clean['fullName'] ?? $clean['name'] ?? 'Applicant';
    $subject = '[APPLICATION] ' . mbd_cut($clean['roleType'] ?? 'Sales role', 40)
        . ' - ' . mbd_cut($applicantName, 60);
} else {
    $subject = 'New lead: ' . mbd_cut($who, 60)
        . (isset($clean['source']) ? ' (' . mbd_cut($clean['source'], 30) . ')' : '');
}

$html = '<div style="font-family:Arial,Helvetica,sans-serif;max-width:640px">'
    . '<div style="background:#0057C2;color:#fff;padding:18px 20px">'
    . '<div style="font-size:11px;letter-spacing:1.5px;text-transform:uppercase;opacity:.75">'
    . 'mybusinessdeals</div>'
    . '<div style="font-size:20px;font-weight:bold;margin-top:4px">' . esc($subject) . '</div>'
    . '</div>'
    . '<table style="width:100%;border-collapse:collapse;margin-top:12px">' . $rows . '</table>'
    . '<p style="color:#4A4A5E;font-size:12px;margin-top:16px">Submitted '
    . esc(gmdate('d M Y H:i')) . ' UTC from ' . esc($ip) . '</p>'
    . '</div>';

$plainBody = "New lead from the mybusinessdeals website\n"
    . str_repeat('-', 44) . "\n" . $plain
    . str_repeat('-', 44) . "\nSubmitted " . gmdate('d M Y H:i') . " UTC from {$ip}\n";

// ─── Assemble the message ────────────────────────────────────────────────────
// Plain text first, HTML second — mail clients render the last part they
// understand, and a text part keeps spam filters happy. With a CV, that pair
// is wrapped in multipart/mixed alongside the attachment.
$boundary = 'mbd_' . bin2hex(random_bytes(12));

$altBody = "--{$boundary}\r\n"
    . "Content-Type: text/plain; charset=UTF-8\r\n"
    . "Content-Transfer-Encoding: 8bit\r\n\r\n"
    . $plainBody . "\r\n"
    . "--{$boundary}\r\n"
    . "Content-Type: text/html; charset=UTF-8\r\n"
    . "Content-Transfer-Encoding: 8bit\r\n\r\n"
    . $html . "\r\n"
    . "--{$boundary}--\r\n";

if ($cv) {
    $mixed = 'mbdm_' . bin2hex(random_bytes(12));
    $contentType = 'multipart/mixed; boundary="' . $mixed . '"';
    $mimeBody = "--{$mixed}\r\n"
        . 'Content-Type: multipart/alternative; boundary="' . $boundary . "\"\r\n\r\n"
        . $altBody . "\r\n"
        . "--{$mixed}\r\n"
        . 'Content-Type: ' . $cv['mime'] . '; name="' . $cv['name'] . "\"\r\n"
        . "Content-Transfer-Encoding: base64\r\n"
        . 'Content-Disposition: attachment; filename="' . $cv['name'] . "\"\r\n\r\n"
        . chunk_split(base64_encode($cv['data']), 76, "\r\n")
        . "--{$mixed}--\r\n";
} else {
    $contentType = 'multipart/alternative; boundary="' . $boundary . '"';
    $mimeBody = $altBody;
}

$headers = [
    'From: ' . mbd_header_encode($FROM_NAME) . ' <' . $FROM_EMAIL . '>',
    'To: ' . $NOTIFY_EMAIL,
    'Subject: ' . mbd_header_encode($subject),
    'Date: ' . date('r'),
    'Message-ID: <' . bin2hex(random_bytes(10)) . '@'
        . ($_SERVER['SERVER_NAME'] ?? 'localhost') . '>',
    'MIME-Version: 1.0',
    'Content-Type: ' . $contentType,
];
if (!empty($clean['email'])) {
    // Hitting reply should go straight to the enquirer.
    $headers[] = 'Reply-To: ' . $clean['email'];
}

$message = implode("\r\n", $headers) . "\r\n\r\n" . $mimeBody;

// ─── Send: authenticated SMTP first, mail() as a fallback ────────────────────
$sent = false;

if ($SMTP_USER !== '' && $SMTP_PASS !== '') {
    [$ok, $err] = mbd_smtp_send([
        'host' => $SMTP_HOST, 'port' => $SMTP_PORT, 'secure' => $SMTP_SECURE,
        'user' => $SMTP_USER, 'pass' => $SMTP_PASS,
        'from' => $FROM_EMAIL, 'to' => [$NOTIFY_EMAIL],
        'message' => $message,
    ]);
    $sent = $ok;
    if (!$ok) {
        logError('SMTP failed: ' . $err);
    }
} else {
    logError('SMTP_USER / SMTP_PASS not set in config.php - trying mail() instead');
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

if (!$sent) {
    respond(false, 'Sorry, something went wrong. Please call 0161 470 2343.', 502);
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

respond(true, 'Thanks - we will be in touch.');