<?php
/**
 * send.php — обработчик формы Бюро переводов «Литтера».
 * Хостинг: InfinityFree (bplittera.rf.gd). Сайт: https://bplittera.ru
 */

declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// ВАЖНО: Теперь мы указываем, что файлы лежат в папке PHPMailer
require __DIR__ . '/PHPMailer/PHPMailer.php';
require __DIR__ . '/PHPMailer/SMTP.php';
require __DIR__ . '/PHPMailer/Exception.php';
require __DIR__ . '/smtp-config.php';

const SITE_ORIGIN  = 'https://bplittera.ru';
const LANG_DEFAULT = 'ru';
const LANG_ALLOWED = ['ru','en','de','fr','es','it','pt','nl','pl','cs','ro','hu','bg','el','tr','zh','ja','ko','ar','hr'];

function back_url(string $status, string $lang): string {
    $base = SITE_ORIGIN . '/';
    $q = ['contact' => $status];
    if ($lang !== LANG_DEFAULT) $q['lang'] = $lang;
    return $base . '?' . http_build_query($q) . '#form';
}

function detect_lang(): string {
    $raw = $_POST['lang'] ?? $_GET['lang'] ?? '';
    if (is_string($raw) && in_array($raw, LANG_ALLOWED, true)) return $raw;

    if (isset($_SERVER['HTTP_REFERER'])) {
        $q = parse_url($_SERVER['HTTP_REFERER'], PHP_URL_QUERY);
        if ($q) {
            parse_str($q, $params);
            if (!empty($params['lang']) && in_array($params['lang'], LANG_ALLOWED, true)) {
                return $params['lang'];
            }
        }
    }
    return LANG_DEFAULT;
}

$lang = detect_lang();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ' . back_url('error', $lang));
    exit;
}

// Honeypot (скрытое поле)
if (!empty($_POST['website'])) {
    header('Location: ' . back_url('success', $lang));
    exit;
}

$name    = trim((string)($_POST['name']    ?? ''));
$phone   = trim((string)($_POST['phone']   ?? ''));
$email   = trim((string)($_POST['email']   ?? ''));
$message = trim((string)($_POST['message'] ?? ''));

// Обязательные: имя и телефон
if ($name === '' || $phone === '') {
    header('Location: ' . back_url('error', $lang));
    exit;
}

// Email необязателен, но если указан — должен быть валидным
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    header('Location: ' . back_url('error', $lang));
    exit;
}

$mail = new PHPMailer(true);
try {
    $mail->isSMTP();
    $mail->Host       = $SMTP['host'];
    $mail->SMTPAuth   = true;
    $mail->Username   = $SMTP['user'];
    $mail->Password   = $SMTP['pass'];
    $mail->SMTPSecure = $SMTP['secure'] ?? PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = (int)($SMTP['port'] ?? 587);
    $mail->CharSet    = 'UTF-8';

    $mail->setFrom($SMTP['from'], 'Сайт Литтера');
    $mail->addAddress($SMTP['to']);
    $mail->addReplyTo('perevod_littera@bk.ru', 'Литтера');

    // Если клиент указал email — ставим его в Reply-To
    if ($email !== '') {
        $mail->addReplyTo($email, $name);
    }

    $mail->Subject = 'Заявка с сайта Литтера [' . $lang . ']';

    $body  = "Имя: {$name}\n";
    $body .= "Телефон: {$phone}\n";
    if ($email !== '')   $body .= "Email: {$email}\n";
    $body .= "Язык интерфейса: {$lang}\n";
    if ($message !== '') $body .= "\nСообщение:\n{$message}\n";
    $mail->Body = $body;

    // Вложения: до 5 файлов
    if (!empty($_FILES['attachments']['tmp_name']) && is_array($_FILES['attachments']['tmp_name'])) {
        $max = 5;
        $count = 0;
        foreach ($_FILES['attachments']['tmp_name'] as $i => $tmp) {
            if ($count >= $max) break;
            if (!is_uploaded_file($tmp)) continue;
            $orig = $_FILES['attachments']['name'][$i] ?? ('file' . $i);
            $mail->addAttachment($tmp, $orig);
            $count++;
        }
    }

    $mail->send();
    header('Location: ' . back_url('success', $lang));
    exit;
} catch (Exception $e) {
    error_log('Littera send.php: ' . $e->getMessage());
    header('Location: ' . back_url('error', $lang));
    exit;
}