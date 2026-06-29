<?php
/**
 * PHP email handler for Kamboj@4316 contact forms.
 *
 * Deployment:
 *   1. Run `composer install` in this directory to install PHPMailer.
 *   2. Set SMTP env vars (see below) in your hosting control panel or .env file.
 *   3. Upload this folder to your web server at a path like /api/.
 *   4. To use this instead of the Next.js API route, update the fetch URL in
 *      src/app/tour/tour-client.tsx from '/api/send-form' to '/api/send-form.php'.
 *
 * Required environment variables:
 *   SMTP_HOST  — e.g. smtp.dreamhost.com
 *   SMTP_PORT  — e.g. 465
 *   SMTP_USER  — your SMTP username / from address
 *   SMTP_PASS  — your SMTP password
 *   SMTP_FROM  — (optional) display name + address, e.g. "Kamboj@4316 <info@softleo.com>"
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

// ── Parse body ────────────────────────────────────────────────────────────────
$raw   = file_get_contents('php://input');
$input = json_decode($raw, true);

if (!is_array($input)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid JSON']);
    exit();
}

$formType = $input['formType'] ?? '';
$subject  = $input['subject']  ?? '';
$fields   = $input['fields']   ?? [];

$validTypes = ['tour', 'message', 'application'];
if (!in_array($formType, $validTypes, true)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid formType']);
    exit();
}

if (!is_string($subject) || strlen($subject) === 0 || strlen($subject) > 200) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid subject']);
    exit();
}

if (!is_array($fields)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid fields']);
    exit();
}

// ── SMTP config ───────────────────────────────────────────────────────────────
$defaultSender = 'contact@kamboj.info';
$smtpHost      = getenv('SMTP_HOST') ?: 'smtp.dreamhost.com';
$smtpPort      = (int)(getenv('SMTP_PORT') ?: '587');
$smtpUser      = getenv('SMTP_USER') ?: $defaultSender;
$smtpPass      = getenv('SMTP_PASS')?: 'Mortgage@15aug';
$smtpFrom      = getenv('SMTP_FROM') ?: "Kamboj@4316 <{$defaultSender}>";

if (!$smtpPass) {
    http_response_code(500);
    echo json_encode(['error' => 'SMTP not configured: missing SMTP_PASS']);
    exit();
}

$recipients = [
    'deepakkamboj@gmail.com',
    'diyakamboj@gmail.com',
    'udaykamboj2010@gmail.com',
    'simmi.kamboj@gmail.com',
];

// ── Build email body ──────────────────────────────────────────────────────────
$labelMap = [
    'tour'        => 'Tour request',
    'message'     => 'Message',
    'application' => 'Rental application',
];
$label = $labelMap[$formType];

$rows     = '';
$textBody = '';
foreach ($fields as $k => $v) {
    $k = (string)$k;
    $v = (string)$v;
    if (trim($v) === '') continue;
    $rows     .= '<tr>'
        . '<td style="padding:6px 12px;background:#f5f5f5;font-weight:600;vertical-align:top">' . htmlspecialchars($k, ENT_QUOTES, 'UTF-8') . '</td>'
        . '<td style="padding:6px 12px;white-space:pre-wrap">'                                   . htmlspecialchars($v, ENT_QUOTES, 'UTF-8') . '</td>'
        . '</tr>';
    $textBody .= "{$k}: {$v}\n";
}

$htmlBody = <<<HTML
<div style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;max-width:640px;margin:auto">
  <h2 style="color:#111">New {$label} — 4316 136th St SE, Mill Creek</h2>
  <p style="color:#555">Submitted from kamboj4316 website.</p>
  <table style="border-collapse:collapse;width:100%;border:1px solid #e5e5e5">{$rows}</table>
</div>
HTML;

$replyTo = $fields['Email'] ?? $fields['email'] ?? null;

// ── Send via PHPMailer ────────────────────────────────────────────────────────
require_once __DIR__ . '/vendor/autoload.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception as MailException;

$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host       = $smtpHost;
    $mail->SMTPAuth   = true;
    $mail->Username   = $smtpUser;
    $mail->Password   = $smtpPass;
    $mail->SMTPSecure = $smtpPort === 465 ? PHPMailer::ENCRYPTION_SMTPS : PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = $smtpPort;
    $mail->CharSet    = 'UTF-8';

    // Parse "Name <email>" format from SMTP_FROM
    if (preg_match('/^(.+?)\s*<(.+?)>$/', $smtpFrom, $m)) {
        $mail->setFrom($m[2], $m[1]);
    } else {
        $mail->setFrom($smtpUser, 'Kamboj@4316');
    }

    foreach ($recipients as $addr) {
        $mail->addAddress($addr);
    }

    if ($replyTo) {
        $mail->addReplyTo($replyTo);
    }

    $mail->isHTML(true);
    $mail->Subject = $subject;
    $mail->Body    = $htmlBody;
    $mail->AltBody = "New {$label} — 4316 136th St SE, Mill Creek\n\n{$textBody}";

    $mail->send();

    echo json_encode(['ok' => true]);
} catch (MailException $e) {
    http_response_code(500);
    echo json_encode(['error' => $mail->ErrorInfo]);
}
