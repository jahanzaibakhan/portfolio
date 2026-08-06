<?php
declare(strict_types=1);

$upstream = 'http://127.0.0.1:3070';
$uri = $_SERVER['REQUEST_URI'] ?? '/';
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$contentType = $_SERVER['CONTENT_TYPE'] ?? '';
$rawBody = file_get_contents('php://input');

if (!function_exists('curl_init')) {
    http_response_code(500);
    echo 'PHP cURL extension is required.';
    exit;
}

$ch = curl_init($upstream . $uri);
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, $method);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HEADER, true);
curl_setopt($ch, CURLOPT_FOLLOWLOCATION, false);
curl_setopt($ch, CURLOPT_TIMEOUT, 60);
curl_setopt($ch, CURLOPT_CONNECTTIMEOUT, 5);

$curlHeaders = [
    'Host: ' . ($_SERVER['HTTP_HOST'] ?? 'localhost'),
    'X-Forwarded-For: ' . ($_SERVER['REMOTE_ADDR'] ?? ''),
    'X-Forwarded-Proto: ' . (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off' ? 'https' : 'http'),
];

if (!empty($_SERVER['HTTP_COOKIE'])) {
    $curlHeaders[] = 'Cookie: ' . $_SERVER['HTTP_COOKIE'];
}

if (in_array($method, ['POST', 'PUT', 'PATCH', 'DELETE'], true) && $rawBody !== '') {
    if ($contentType) {
        $curlHeaders[] = 'Content-Type: ' . $contentType;
    }
    curl_setopt($ch, CURLOPT_POSTFIELDS, $rawBody);
} elseif ($contentType) {
    $curlHeaders[] = 'Content-Type: ' . $contentType;
}

curl_setopt($ch, CURLOPT_HTTPHEADER, $curlHeaders);
$response = curl_exec($ch);
$errno = curl_errno($ch);
$err = curl_error($ch);
$headerSize = (int) curl_getinfo($ch, CURLINFO_HEADER_SIZE);
curl_close($ch);

if ($errno !== 0 || $response === false) {
    http_response_code(502);
    echo 'Bad Gateway — Portfolio Node app is not running on port 3070. ' . ($err ?: "curl $errno");
    exit;
}

$headersBlock = substr($response, 0, $headerSize);
$bodyOut = substr($response, $headerSize);
$lines = preg_split('/\r\n|\n|\r/', $headersBlock);
$first = array_shift($lines);
if (is_string($first) && preg_match('#HTTP/\d\.\d (\d{3})#', $first, $m)) {
    http_response_code((int) $m[1]);
}
foreach ($lines as $line) {
    if ($line === '') continue;
    $lower = strtolower($line);
    if (strpos($lower, 'transfer-encoding:') === 0) continue;
    if (strpos($lower, 'connection:') === 0) continue;
    if (strpos($lower, 'content-length:') === 0) continue;
    header($line, false);
}
echo $bodyOut;
