<?php
/**
 * public/api/config.sample.php
 *
 * COPY THIS TO config.php ON THE SERVER AND FILL IT IN.
 *
 * config.php holds your Resend API key. Never commit it. Add this to
 * .gitignore before you do anything else:
 *
 *     public/api/config.php
 *     public/api/lead-errors.log
 *
 * Because public/ is copied verbatim into out/, this sample file WILL be
 * deployed — that is fine, it contains no secrets. config.php should be
 * created directly on the server via Hostinger's file manager so the key
 * never touches the repo.
 */

return [
    // Resend API key — the same one app/api/submit-lead/route.ts uses.
    'RESEND_API_KEY' => '',

    // Where new leads are sent.
    'NOTIFY_EMAIL' => 'hello@mybusinessdeals.co.uk',

    // Must be on a domain verified in your Resend account, or sending fails.
    'FROM_EMAIL' => 'website@mybusinessdeals.co.uk',

    // Optional: Google Apps Script webhook to mirror leads into a sheet.
    // Leave empty to skip.
    'GOOGLE_SHEET_WEBHOOK' => '',

    // Only accept posts from your own site.
    'ALLOWED_ORIGIN' => 'https://www.mybusinessdeals.co.uk',

    // Turn on while testing, then turn off. Writes lead-errors.log next to
    // this file — make sure that path is not publicly readable, or move the
    // log outside the web root once you are done.
    'DEBUG_LOG' => false,
];