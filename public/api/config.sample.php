<?php
/**
 * config.sample.php — TEMPLATE ONLY. Contains no secrets; safe to deploy.
 *
 * WHERE THE REAL FILE GOES
 *
 * Copy this to a file called  mbd-config.php  ONE LEVEL ABOVE public_html:
 *
 *     domains/mybusinessdeals.co.uk/mbd-config.php          <- here
 *     domains/mybusinessdeals.co.uk/public_html/api/...     <- not here
 *
 * In hPanel File Manager that is the very top folder — the one that shows
 * public_html as a subfolder. Nothing a deploy uploads can reach it.
 *
 * Then open  https://www.mybusinessdeals.co.uk/api/submit-lead.php?health
 * It should read  "ok":true,"config":"outside web root".
 *
 * WHICH MAIL SERVER (22 Oct 2026)
 * The domain's email is hosted at ZOHO (MX = mx.zoho.com), and its SPF/DMARC
 * only trust Zoho. Sending through smtp.hostinger.com is accepted by the
 * server and then never arrives. Always send through Zoho.
 *
 * SMTP_PASS is a Zoho APP PASSWORD, not the normal login:
 *   Zoho Mail -> profile picture -> My Account -> Security -> App Passwords
 */

return [
    // Zoho SMTP (.com data centre, matching mx.zoho.com).
    'SMTP_HOST'   => 'smtp.zoho.com',
    'SMTP_PORT'   => 465,
    'SMTP_SECURE' => 'ssl',

    // The FULL mailbox address the website sends from, and its app password.
    'SMTP_USER'   => 'hello@mybusinessdeals.co.uk',
    'SMTP_PASS'   => '',

    // Must be the SAME mailbox as SMTP_USER, or Zoho rejects the send.
    'FROM_EMAIL'  => 'hello@mybusinessdeals.co.uk',
    'FROM_NAME'   => 'mybusinessdeals website',

    // Where leads and job applications are delivered.
    'NOTIFY_EMAIL' => 'hello@mybusinessdeals.co.uk',

    // Job applicants get an automatic, branded confirmation email.
    'APPLICANT_CONFIRMATION' => true,
    'CAREERS_FROM_NAME'      => 'mybusinessdeals Careers',
    // The confirmation promises a reply to shortlisted applicants within this
    // many working days. Keep it true to how fast the team actually responds.
    'REVIEW_DAYS'            => 5,

    // Optional: Google Apps Script webhook to mirror leads into a sheet.
    'GOOGLE_SHEET_WEBHOOK' => '',

    // Only accept posts from the site itself.
    'ALLOWED_ORIGIN' => 'https://www.mybusinessdeals.co.uk',

    // Turn on only while diagnosing. Writes api/lead-errors.log.
    'DEBUG_LOG' => false,
];
