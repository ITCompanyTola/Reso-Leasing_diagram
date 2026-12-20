<?php
/* Приём заявки с формы сайта. POST JSON {fullName, department}. Ответ: {"ok":true} или {"ok":false,"error":"…"}. */
require __DIR__ . '/../private/lib.php';
$cfg = reso_config();

// CORS — только если форма стоит на другом домене и он указан в настройках
$origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';
$allowed = isset($cfg['allowed_origins']) ? (array)$cfg['allowed_origins'] : [];
if ($origin !== '' && in_array(rtrim($origin, '/'), array_map(function ($o) { return rtrim($o, '/'); }, $allowed), true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Accept');
    header('Access-Control-Max-Age: 86400');
}
$method = isset($_SERVER['REQUEST_METHOD']) ? $_SERVER['REQUEST_METHOD'] : 'GET';
if ($method === 'OPTIONS') { http_response_code(204); exit; }
if ($method !== 'POST') reso_json(405, ['ok' => false, 'error' => 'method']);

$raw = file_get_contents('php://input', false, null, 0, 10000);
$data = json_decode($raw, true);
if (!is_array($data)) $data = $_POST;

// ловушка для ботов: невидимое поле должно быть пустым
if (!empty($data['website'])) reso_json(200, ['ok' => true]);

$name = reso_clean(isset($data['fullName']) ? $data['fullName'] : '', 120);
$dept = reso_clean(isset($data['department']) ? $data['department'] : '', 120);

if (reso_len($name) < 3 || !preg_match('/^[\p{L}][\p{L}\'’\- ]*\s+[\p{L}][\p{L}\'’\- ]*$/u', $name)) {
    reso_json(422, ['ok' => false, 'error' => 'name']);
}
if (!in_array($dept, reso_departments(), true)) reso_json(422, ['ok' => false, 'error' => 'department']);
if (!reso_rate_ok()) reso_json(429, ['ok' => false, 'error' => 'rate']);

$id = reso_append($name, $dept);
if ($id === false) reso_json(500, ['ok' => false, 'error' => 'storage']);
reso_json(200, ['ok' => true]);
