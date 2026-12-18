<?php
declare(strict_types=1);

header('Cache-Control: no-store');

function finish(bool $ok, string $message = ''): void {
    $lang = strtolower((string)($_POST['lang'] ?? 'ru'));
    $allowed = ['ru','en','de','sk','cs','pl','fr','es','it','zh','pt','nl','ro','hu','bg','el','tr','ja','ko','ar','sv','da','no','fi','hr'];
    if (!in_array($lang, $allowed, true)) $lang = 'ru';
    $result = $ok ? 'success' : 'error';
    header('Location: https://bplittera.ru/?form=' . $result . '&lang=' . rawurlencode($lang) . '#form', true, 303);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    header('Allow: POST');
    exit('Method not allowed');
}

// PHP can discard all POST fields when post_max_size is exceeded.
if (empty($_POST) && empty($_FILES) && (int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 0) {
    finish(false, 'Request too large');
}
if (!empty($_POST['website'] ?? '')) finish(true);
if (($_POST['personal_data_consent'] ?? '') !== '1') finish(false);

$name = trim((string)($_POST['name'] ?? ''));
$phone = trim((string)($_POST['phone'] ?? ''));
$email = trim((string)($_POST['email'] ?? ''));
$message = trim((string)($_POST['message'] ?? ''));
$marketingConsent = (($_POST['marketing_consent'] ?? '') === '1');
$lang = strtolower((string)($_POST['lang'] ?? 'ru'));

if ($name === '' || $phone === '' || $email === '' || $message === '') finish(false);
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) finish(false);
if (preg_match('/[\r\n]/', $email) || preg_match('/[\r\n]/', $name)) finish(false);
if (mb_strlen($name, 'UTF-8') > 200 || mb_strlen($phone, 'UTF-8') > 80 ||
    mb_strlen($email, 'UTF-8') > 254 || mb_strlen($message, 'UTF-8') > 12000) finish(false);
if (strlen(preg_replace('/\D+/', '', $phone)) < 5) finish(false);

$attachments = [];
$allowed = [
    'pdf' => ['application/pdf'],
    'doc' => ['application/msword', 'application/x-ole-storage', 'application/CDFV2'],
    'docx' => ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/zip'],
    'jpg' => ['image/jpeg'],
    'jpeg' => ['image/jpeg'],
    'png' => ['image/png'],
];
if (isset($_FILES['attachments'])) {
    $files = $_FILES['attachments'];
    if (!is_array($files['tmp_name'] ?? null)) finish(false);
    $count = count($files['tmp_name']);
    if ($count > 5) finish(false);
    $finfo = new finfo(FILEINFO_MIME_TYPE);
    for ($i = 0; $i < $count; $i++) {
        $error = $files['error'][$i] ?? UPLOAD_ERR_NO_FILE;
        if ($error === UPLOAD_ERR_NO_FILE) continue;
        if ($error !== UPLOAD_ERR_OK) finish(false);
        $tmp = (string)($files['tmp_name'][$i] ?? '');
        if ($tmp === '' || !is_uploaded_file($tmp)) finish(false);
        $size = (int)($files['size'][$i] ?? 0);
        if ($size < 1 || $size > 10 * 1024 * 1024) finish(false);
        $original = basename((string)($files['name'][$i] ?? 'attachment'));
        $ext = strtolower(pathinfo($original, PATHINFO_EXTENSION));
        if (!isset($allowed[$ext])) finish(false);
        $mime = $finfo->file($tmp);
        if (!in_array($mime, $allowed[$ext], true)) finish(false);
        $safe = preg_replace('/[^\pL\pN._-]/u', '_', $original);
        if (!$safe) $safe = 'attachment.' . $ext;
        $attachments[] = ['path' => $tmp, 'name' => $safe];
    }
}

$configPath = __DIR__ . '/smtp-config.php';
if (!is_file($configPath)) finish(false);
$config = require $configPath;
if (!is_array($config) || empty($config['host']) || empty($config['username']) ||
    empty($config['password']) || empty($config['to_email'])) finish(false);

require_once __DIR__ . '/PHPMailer/Exception.php';
require_once __DIR__ . '/PHPMailer/PHPMailer.php';
require_once __DIR__ . '/PHPMailer/SMTP.php';

try {
    $mail = new \PHPMailer\PHPMailer\PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = (string)$config['host'];
    $mail->SMTPAuth = true;
    $mail->Username = (string)$config['username'];
    $mail->Password = (string)$config['password'];
    $mail->SMTPSecure = (string)($config['encryption'] ?? 'tls');
    $mail->Port = (int)($config['port'] ?? 587);
    $mail->CharSet = 'UTF-8';
    $mail->Timeout = 25;
    $mail->setFrom((string)$config['username'], 'Бюро переводов Литтера');
    $mail->addAddress((string)$config['to_email']);
    $mail->addReplyTo($email, $name);
    $mail->Subject = 'Заявка с сайта Бюро переводов Литтера';
    $mail->Body = "Имя: {$name}\nТелефон: {$phone}\nEmail: {$email}\nЯзык интерфейса: {$lang}\nСогласие на обработку персональных данных: да\nСогласие на рекламные сообщения: " . ($marketingConsent ? 'да' : 'нет') . "\n\nСообщение:\n{$message}\n";
    foreach ($attachments as $file) $mail->addAttachment($file['path'], $file['name']);
    $mail->send();
    finish(true);
} catch (Throwable $e) {
    error_log('Littera form mail error: ' . $e->getMessage());
    finish(false);
}
