<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $status, bool $ok, string $message): void {
    http_response_code($status);
    echo json_encode(['ok' => $ok, 'message' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') respond(405, false, 'Method not allowed');
if (!empty($_POST['website'] ?? '')) respond(200, true, 'OK');

$name = trim((string)($_POST['name'] ?? ''));
$phone = trim((string)($_POST['phone'] ?? ''));
$email = trim((string)($_POST['email'] ?? ''));
$message = trim((string)($_POST['message'] ?? ''));
$lang = preg_replace('/[^a-z-]/i', '', (string)($_POST['lang'] ?? 'ru')) ?: 'ru';
if ($name === '' || $phone === '') respond(422, false, 'Укажите имя и телефон.');
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) respond(422, false, 'Некорректный адрес электронной почты.');
if (preg_match_all('/./us', $name) > 200 || preg_match_all('/./us', $phone) > 80 || preg_match_all('/./us', $email) > 254 || preg_match_all('/./us', $message) > 12000) respond(422, false, 'Слишком большой объём данных.');

$to = 'perevod_littera@bk.ru';
$from = 'no-reply@bplittera.ru';
$subject = '=?UTF-8?B?' . base64_encode('Заявка с сайта Литтера [' . $lang . ']') . '?=';
$body = "Имя: {$name}\r\nТелефон: {$phone}\r\n";
if ($email !== '') $body .= "Email: {$email}\r\n";
$body .= "Язык интерфейса: {$lang}\r\n";
if ($message !== '') $body .= "\r\nСообщение:\r\n{$message}\r\n";

$attachments = [];
if (isset($_FILES['attachments']) && is_array($_FILES['attachments']['tmp_name'] ?? null)) {
    $names = $_FILES['attachments']['name'] ?? [];
    $sizes = $_FILES['attachments']['size'] ?? [];
    $errors = $_FILES['attachments']['error'] ?? [];
    $allowed = ['pdf','doc','docx','jpg','jpeg','png'];
    foreach ($_FILES['attachments']['tmp_name'] as $i => $tmp) {
        if (($errors[$i] ?? UPLOAD_ERR_NO_FILE) === UPLOAD_ERR_NO_FILE) continue;
        if (($errors[$i] ?? UPLOAD_ERR_OK) !== UPLOAD_ERR_OK || !is_uploaded_file($tmp)) respond(400, false, 'Не удалось загрузить вложение.');
        if (count($attachments) >= 5 || ($sizes[$i] ?? 0) > 10 * 1024 * 1024) respond(413, false, 'Можно приложить до 5 файлов размером не более 10 МБ каждый.');
        $filename = basename((string)($names[$i] ?? 'file'));
        $ext = strtolower(pathinfo($filename, PATHINFO_EXTENSION));
        if (!in_array($ext, $allowed, true)) respond(415, false, 'Недопустимый формат вложения.');
        $attachments[] = ['path' => $tmp, 'name' => preg_replace('/[^\pL\pN._-]/u', '_', $filename) ?: 'file.' . $ext];
    }
}

$boundary = '=_Littera_' . bin2hex(random_bytes(16));
$headers = [
    'From: Littera website <' . $from . '>',
    'MIME-Version: 1.0',
    'Content-Type: multipart/mixed; boundary="' . $boundary . '"'
];
if ($email !== '') $headers[] = 'Reply-To: ' . $email;
$payload = "--{$boundary}\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n\r\n" . $body . "\r\n";
foreach ($attachments as $file) {
    $data = file_get_contents($file['path']);
    if ($data === false) respond(500, false, 'Не удалось прочитать вложение.');
    $payload .= "--{$boundary}\r\nContent-Type: application/octet-stream; name=\"{$file['name']}\"\r\nContent-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"{$file['name']}\"\r\n\r\n" . chunk_split(base64_encode($data)) . "\r\n";
}
$payload .= "--{$boundary}--\r\n";

// PHP mail() must be enabled by the hosting provider. If disabled, configure the host's mail transport.
$sent = @mail($to, $subject, $payload, implode("\r\n", $headers));
if (!$sent) {
    error_log('Littera send.php: PHP mail() returned false; configure mail transport on hosting.');
    respond(503, false, 'Почтовая отправка не настроена на сервере. Обратитесь к администратору хостинга.');
}
respond(200, true, 'Заявка принята.');
