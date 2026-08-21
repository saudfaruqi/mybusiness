<?php
/**
 * submit-lead.php — /public_html/api/submit-lead.php
 *
 * FIXES IN THIS VERSION
 *
 * 1. CONSENT BUG (compliance). `!empty($input['gdpr'])` returned TRUE for the
 *    STRING 'false', which is what FormData sends for a boolean false. Every
 *    lead through the FormData path was recorded as having given marketing
 *    consent when they had declined. Now parsed explicitly.
 *
 * 2. FIELD ALIASES. The React client now sends the canonical names
 *    `coverNeeded` and `wasteType`; older code sent `coverType` and
 *    `wasteStreams`. This file accepts BOTH so nothing is lost during the
 *    migration. Remove the legacy names once the frontend is fully deployed.
 *
 * 3. HONEYPOT. Bots filling the hidden `website` field are dropped with a
 *    silent 200 so they do not retry, and no email is sent.
 *
 * 4. UPLOAD DIRECTORY MOVED OUT OF THE WEB ROOT. Bills contain meter numbers,
 *    addresses and account numbers. They were being written to
 *    /public_html/uploads/bills/ — publicly reachable over HTTP. See the
 *    UPLOAD_DIR note below; you must create the new directory.
 *
 * 5. SECRETS MOVED. The Google Sheets webhook URL was hardcoded here. Move it
 *    to config.php outside the web root (see below).
 *
 * 6. ALLOWED_ORIGIN corrected to the www host the site actually serves.
 *
 * 7. Sheet payload no longer HTML-escaped — you were getting &amp; in your CRM.
 *    Escaping is applied only where output is rendered.
 */

error_reporting(0);
ini_set('display_errors', 0);

// ─── CONFIG ───────────────────────────────────────────────────────────────────
// Create /home/<user>/mbd-config/config.php (OUTSIDE public_html) containing:
//   <?php return ['SHEET_WEBHOOK' => 'https://script.google.com/...'];
$configPath = __DIR__ . '/../../mbd-config/config.php';
$config = file_exists($configPath) ? require $configPath : [];

define('NOTIFY_EMAIL',   'mybusinessdealsmanagement@gmail.com');
define('FROM_EMAIL',     'hello@mybusinessdeals.co.uk');
define('ALLOWED_ORIGIN', 'https://www.mybusinessdeals.co.uk');
define('SHEET_WEBHOOK',  $config['SHEET_WEBHOOK'] ?? '');

// ─── UPLOADS ──────────────────────────────────────────────────────────────────
// MUST be outside the web root. Create /home/<user>/mbd-uploads/bills/ and
// chmod it 0750. If your host will not allow this, at minimum add a
// .htaccess containing "Deny from all" inside the uploads directory.
define('UPLOAD_DIR', __DIR__ . '/../../mbd-uploads/bills/');
define('MAX_FILE_SIZE', 10 * 1024 * 1024);
define('ALLOWED_MIME_TYPES', ['application/pdf', 'image/jpeg', 'image/png']);
define('ALLOWED_EXTENSIONS', ['pdf', 'jpg', 'jpeg', 'png']);

header('Access-Control-Allow-Origin: ' . ALLOWED_ORIGIN);
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);
if (!$input) { $input = $_POST; }

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function raw(string $key, string $fallback = ''): string {
    global $input;
    return trim((string)($input[$key] ?? $_POST[$key] ?? $fallback));
}

/** Raw value, first non-empty of several accepted key names. */
function rawAny(array $keys, string $fallback = ''): string {
    foreach ($keys as $k) {
        $v = raw($k);
        if ($v !== '') return $v;
    }
    return $fallback;
}

/** Escaped for display in the notification email. */
function clean(string $value): string {
    return htmlspecialchars(strip_tags($value), ENT_QUOTES, 'UTF-8');
}

function field(string $key, string $fallback = ''): string {
    return clean(raw($key, $fallback));
}

function fieldAny(array $keys, string $fallback = ''): string {
    return clean(rawAny($keys, $fallback));
}

/** Robust boolean parse — the string 'false' must not read as true. */
function truthy(string $v): bool {
    return in_array(strtolower(trim($v)), ['1', 'true', 'yes', 'on'], true);
}

// ─── HONEYPOT ─────────────────────────────────────────────────────────────────
// Hidden field. Humans never see it; bots fill it. Silent success so the bot
// does not retry, but nothing is emailed or stored.
if (raw('website') !== '') {
    echo json_encode(['success' => true, 'message' => 'Lead received']);
    exit;
}

// ─── COMMON FIELDS ────────────────────────────────────────────────────────────
$source       = field('source', 'Unknown');
$name         = field('name');
$fullName     = field('fullName') ?: $name;
$displayName  = $fullName ?: $name;
$businessName = field('businessName');
$businessType = field('businessType');
$email        = field('email');
$phone        = field('phone');
$postcode     = field('postcode');
$message      = field('message');
$bestTime     = field('bestTime');
$gdpr         = truthy(raw('gdpr')) ? 'Yes' : 'No';

// ─── ENERGY ───────────────────────────────────────────────────────────────────
$energyType      = field('energyType');
$currentSupplier = field('currentSupplier');
$contractEndDate = field('contractEndDate');
$monthlySpend    = field('monthlySpend');

// ─── INSURANCE ────────────────────────────────────────────────────────────────
// Accepts the canonical 'coverNeeded' and the legacy 'coverType'.
$coverNeeded = fieldAny(['coverNeeded', 'coverType']);
$insProvider = field('insProvider');
$renewalDate = field('renewalDate');
$employees   = field('employees');
$turnover    = field('turnover');

// ─── WASTE ────────────────────────────────────────────────────────────────────
// Accepts the canonical 'wasteType' and the legacy 'wasteStreams'.
$wasteType      = fieldAny(['wasteType', 'wasteStreams']);
$wasteFrequency = field('wasteFrequency');
$wasteProvider  = field('wasteProvider');
$wasteSpend     = field('wasteSpend');
$wasteVolume    = field('wasteVolume');

// ─── BROADBAND ────────────────────────────────────────────────────────────────
$broadbandSupplier     = field('broadbandSupplier');
$broadbandSpeed        = field('broadbandSpeed');
$broadbandContractEnd  = field('broadbandContractEnd');
$broadbandMonthlySpend = field('broadbandMonthlySpend');
$broadbandNotes        = field('broadbandNotes');

// ─── FINANCE / PARTNERS ───────────────────────────────────────────────────────
$financeType    = field('financeType');
$amount         = field('amount');
$tradingHistory = field('tradingHistory');
$partnerType    = field('partnerType');
$clientsRange   = field('clientsRange');

// ─── FILE UPLOAD ──────────────────────────────────────────────────────────────
$uploadedFileName = null;
$uploadedFilePath = null;

if (!empty($_FILES['bill']) && $_FILES['bill']['error'] !== UPLOAD_ERR_NO_FILE) {
    $file = $_FILES['bill'];

    if ($file['error'] !== UPLOAD_ERR_OK) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'File upload error code: ' . $file['error']]);
        exit;
    }
    if ($file['size'] > MAX_FILE_SIZE) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'File exceeds the 10 MB limit']);
        exit;
    }

    $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
    if (!in_array($ext, ALLOWED_EXTENSIONS, true)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Invalid file type. Allowed: PDF, JPG, PNG']);
        exit;
    }

    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $mimeType = $finfo->file($file['tmp_name']);
    if (!in_array($mimeType, ALLOWED_MIME_TYPES, true)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'File content does not match allowed types']);
        exit;
    }

    if (!is_dir(UPLOAD_DIR)) { @mkdir(UPLOAD_DIR, 0750, true); }
    if (!is_writable(UPLOAD_DIR)) {
        http_response_code(500);
        echo json_encode(['success' => false, 'error' => 'Upload directory is not writable']);
        exit;
    }

    $safeOriginal = preg_replace('/[^a-zA-Z0-9._-]/', '_', basename($file['name']));
    $uploadedFileName = date('Ymd_His') . '_' . bin2hex(random_bytes(8)) . '_' . $safeOriginal;
    $uploadedFilePath = UPLOAD_DIR . $uploadedFileName;

    if (!move_uploaded_file($file['tmp_name'], $uploadedFilePath)) {
        http_response_code(500);
        echo json_encode(['success' => false, 'error' => 'Failed to save uploaded file']);
        exit;
    }
    @chmod($uploadedFilePath, 0640);
}

$billStatus = $uploadedFileName ? 'Yes - ' . $uploadedFileName : 'No';

// ─── VALIDATION ───────────────────────────────────────────────────────────────
if ($displayName === '' && $phone === '' && $email === '') {
    http_response_code(422);
    echo json_encode(['success' => false, 'error' => 'A name, phone number or email is required']);
    exit;
}

// ─── SHEET TAB ────────────────────────────────────────────────────────────────
$sourceMap = [
    'EnergyPage'    => 'Energy',
    'InsurancePage' => 'Insurance',
    'WastePage'     => 'Waste',
    'BroadbandPage' => 'Broadband',
    'FinancePage'   => 'Finance',
    'PartnerPage'   => 'Partners',
    'ContactPage'   => 'General',
];
// Homepage/popup sources arrive as e.g. "LeadCaptureBanner_Energy".
$sheetTab = $sourceMap[$source] ?? 'General';
if ($sheetTab === 'General') {
    foreach (['Energy', 'Insurance', 'Waste', 'Broadband', 'Finance'] as $svc) {
        if (stripos($source, $svc) !== false) { $sheetTab = $svc; break; }
    }
}

// ─── SHEET PAYLOAD (unescaped — this is data, not display) ────────────────────
$sheetPayload = [
    'sheet'         => $sheetTab,
    'submittedAt'   => date('c'),
    'Contact Name'  => rawAny(['fullName', 'name']),
    'BUSINESS NAME' => raw('businessName'),
    'PHONE NUMBER'  => raw('phone'),
    'Email'         => raw('email'),
    'POST CODE'     => raw('postcode'),
    'Source'        => raw('source', 'Unknown'),
    'GDPR'          => $gdpr,
    'BestTime'      => raw('bestTime'),
    'Notes'         => raw('message'),
];

if ($sheetTab === 'Energy') {
    $sheetPayload += [
        'EnergyType'                  => raw('energyType'),
        'SUPPLIER'                    => raw('currentSupplier'),
        'ContractEndDate'             => raw('contractEndDate'),
        'EstimatedMonthlyEnergySpend' => raw('monthlySpend'),
        'BusinessType'                => raw('businessType'),
        'BillUploaded'                => $billStatus,
    ];
} elseif ($sheetTab === 'Insurance') {
    $sheetPayload += [
        'BusinessType'          => raw('businessType'),
        'INSURANCE_CoverType'   => rawAny(['coverNeeded', 'coverType']),
        'INSURANCE_Provider'    => raw('insProvider'),
        'INSURANCE_RenewalDate' => raw('renewalDate'),
        'INSURANCE_Employees'   => raw('employees'),
        'INSURANCE_Turnover'    => raw('turnover'),
    ];
} elseif ($sheetTab === 'Waste') {
    $sheetPayload += [
        'WASTE_Streams'             => rawAny(['wasteType', 'wasteStreams']),
        'WASTE_CollectionFrequency' => raw('wasteFrequency'),
        'WASTE_Provider'            => raw('wasteProvider'),
        'WASTE_MonthlySpend'        => raw('wasteSpend'),
        'BillUploaded'              => $billStatus,
    ];
} elseif ($sheetTab === 'Broadband') {
    $sheetPayload += [
        'BROADBAND_Supplier'     => raw('broadbandSupplier'),
        'BROADBAND_Speed'        => raw('broadbandSpeed'),
        'BROADBAND_ContractEnd'  => raw('broadbandContractEnd'),
        'BROADBAND_MonthlySpend' => raw('broadbandMonthlySpend'),
        'BROADBAND_Notes'        => raw('broadbandNotes'),
        'BusinessType'           => raw('businessType'),
        'BillUploaded'           => $billStatus,
    ];
} elseif ($sheetTab === 'Finance') {
    $sheetPayload += [
        'FinanceType'    => raw('financeType'),
        'AmountNeeded'   => raw('amount'),
        'TradingHistory' => raw('tradingHistory'),
    ];
} elseif ($sheetTab === 'Partners') {
    $sheetPayload += [
        'PartnerType'  => raw('partnerType'),
        'ClientsRange' => raw('clientsRange'),
    ];
}

// ─── EMAIL BODY ───────────────────────────────────────────────────────────────
$rows = [];
$add = function(string $label, string $value) use (&$rows): void {
    if ($value !== '') $rows[] = sprintf("%-26s %s", $label . ':', $value);
};

$add('Source',        $source);
$add('Name',          $displayName);
$add('Business Name', $businessName);
$add('Email',         $email);
$add('Phone',         $phone);
$add('Postcode',      $postcode);
$add('Best Time',     $bestTime);

if ($sheetTab === 'Energy') {
    $add('Business Type',    $businessType);
    $add('Energy Type',      $energyType);
    $add('Current Supplier', $currentSupplier);
    $add('Contract End',     $contractEndDate);
    $add('Monthly Spend',    $monthlySpend);
    $add('Bill Uploaded',    $billStatus);
} elseif ($sheetTab === 'Insurance') {
    $add('Business Type',    $businessType);
    $add('Cover Needed',     $coverNeeded);
    $add('Current Provider', $insProvider);
    $add('Renewal Date',     $renewalDate);
    $add('Employees',        $employees);
    $add('Turnover',         $turnover);
} elseif ($sheetTab === 'Waste') {
    $add('Waste Type',       $wasteType);
    $add('Frequency',        $wasteFrequency);
    $add('Current Provider', $wasteProvider);
    $add('Volume',           $wasteVolume);
    $add('Monthly Spend',    $wasteSpend);
    $add('Bill Uploaded',    $billStatus);
} elseif ($sheetTab === 'Broadband') {
    $add('Business Type',    $businessType);
    $add('Current Provider', $broadbandSupplier);
    $add('Speed',            $broadbandSpeed);
    $add('Contract End',     $broadbandContractEnd);
    $add('Monthly Spend',    $broadbandMonthlySpend);
    $add('Notes',            $broadbandNotes);
    $add('Bill Uploaded',    $billStatus);
} elseif ($sheetTab === 'Finance') {
    $add('Finance Type',    $financeType);
    $add('Amount Needed',   $amount);
    $add('Trading History', $tradingHistory);
} elseif ($sheetTab === 'Partners') {
    $add('Partner Type',     $partnerType);
    $add('Clients To Refer', $clientsRange);
}

$add('Marketing Consent', $gdpr);

if ($message !== '') { $rows[] = ''; $rows[] = 'Notes:'; $rows[] = $message; }

if ($uploadedFileName) {
    $rows[] = '';
    $rows[] = '--- Bill / Invoice Attached ---';
    $rows[] = 'Filename: ' . $uploadedFileName;
}

$rows[] = '';
$rows[] = '---';
$rows[] = 'Submitted: ' . date('d M Y H:i:s T');
$rows[] = 'IP: ' . ($_SERVER['REMOTE_ADDR'] ?? 'unknown');

$body = implode("\n", $rows);

// Flag hot leads in the subject so you can triage from the inbox.
$hotValues = ['OutOfContract', '0-3m'];
$isHot = in_array($contractEndDate, $hotValues, true)
      || in_array($broadbandContractEnd, $hotValues, true);
$prefix = $isHot ? '[HOT LEAD]' : '[Lead]';

$subjectService = $sheetTab !== 'General'
    ? $sheetTab
    : ($energyType ?: $coverNeeded ?: $financeType ?: 'General Enquiry');
$subjectName = $displayName ?: $businessName ?: 'Unknown';
$subject     = "{$prefix} {$subjectService} — {$subjectName}";

// ─── SEND ─────────────────────────────────────────────────────────────────────
// NOTE ON DELIVERABILITY: PHP mail() on shared hosting is a common cause of
// notification emails landing in spam or being rejected outright, because the
// From address (hello@mybusinessdeals.co.uk) usually will not pass SPF/DKIM
// from the host's mail server. Your Next.js route already uses Resend. Moving
// this to the same Resend API via cURL would make delivery consistent and
// verifiable. Worth doing — a lead you never see is a lead you never worked.
$mailHeaders  = "From: mybusinessdeals <" . FROM_EMAIL . ">\r\n";
$mailHeaders .= "Reply-To: " . ($email ?: FROM_EMAIL) . "\r\n";
$mailHeaders .= "MIME-Version: 1.0\r\n";

if ($uploadedFilePath && file_exists($uploadedFilePath)) {
    $boundary   = '==Boundary_' . md5(uniqid('', true));
    $fileData   = chunk_split(base64_encode(file_get_contents($uploadedFilePath)));
    $attachMime = mime_content_type($uploadedFilePath) ?: 'application/octet-stream';
    $attachName = basename($uploadedFileName);

    $mailHeaders .= "Content-Type: multipart/mixed; boundary=\"{$boundary}\"\r\n";

    $mailBody  = "--{$boundary}\r\n";
    $mailBody .= "Content-Type: text/plain; charset=UTF-8\r\n\r\n";
    $mailBody .= $body . "\r\n\r\n";
    $mailBody .= "--{$boundary}\r\n";
    $mailBody .= "Content-Type: {$attachMime}; name=\"{$attachName}\"\r\n";
    $mailBody .= "Content-Transfer-Encoding: base64\r\n";
    $mailBody .= "Content-Disposition: attachment; filename=\"{$attachName}\"\r\n\r\n";
    $mailBody .= $fileData . "\r\n";
    $mailBody .= "--{$boundary}--";

    $sent = mail(NOTIFY_EMAIL, $subject, $mailBody, $mailHeaders);
} else {
    $mailHeaders .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $sent = mail(NOTIFY_EMAIL, $subject, $body, $mailHeaders);
}

// ─── FORWARD TO GOOGLE SHEETS ─────────────────────────────────────────────────
$sheetOk = false;
if (SHEET_WEBHOOK !== '') {
    $ch = curl_init(SHEET_WEBHOOK);
    curl_setopt($ch, CURLOPT_POST,           true);
    curl_setopt($ch, CURLOPT_POSTFIELDS,     json_encode($sheetPayload));
    curl_setopt($ch, CURLOPT_HTTPHEADER,     ['Content-Type: application/json']);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
    curl_setopt($ch, CURLOPT_TIMEOUT,        10);
    curl_exec($ch);
    $sheetOk = curl_getinfo($ch, CURLINFO_HTTP_CODE) < 400;
    curl_close($ch);
}

// ─── RESPOND ──────────────────────────────────────────────────────────────────
// Succeed if EITHER channel captured the lead — previously a mail() failure
// returned 500 even when the row had already landed in the sheet, so the
// customer saw an error for a lead you actually had.
if ($sent || $sheetOk) {
    echo json_encode([
        'success'      => true,
        'message'      => 'Lead received',
        'fileUploaded' => $uploadedFileName !== null,
    ]);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Lead could not be recorded']);
}

exit;