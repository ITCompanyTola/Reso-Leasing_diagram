<?php
/* Общие функции: настройки, хранение заявок в CSV с блокировкой файла. Совместимо с PHP 7.2+. */

if (!defined('RESO_LIB')) {
    define('RESO_LIB', 1);

    function reso_config()
    {
        static $cfg = null;
        if ($cfg === null) {
            $cfg = require __DIR__ . '/config.php';
            date_default_timezone_set(isset($cfg['timezone']) ? $cfg['timezone'] : 'Europe/Moscow');
        }
        return $cfg;
    }

    function reso_departments()
    {
        return [
            'Департамент по работе с персоналом',
            'Департамент развития бизнеса',
            'Коммерческий департамент',
            'Департамент по работе с клиентами',
            'Юридический департамент',
            'Департамент информационных технологий',
            'Финансовый департамент',
            'Департамент рисков',
            'Селект-Финанс',
            'Департамент комплаенс',
            'Департамент экономической безопасности',
            'Департамент изъятого имущества',
            'Авторелиз',
        ];
    }

    function reso_data_file()
    {
        $dir = __DIR__ . '/data';
        if (!is_dir($dir)) @mkdir($dir, 0750, true);
        return $dir . '/registrations.csv';
    }

    function reso_len($s)
    {
        return function_exists('mb_strlen') ? mb_strlen($s, 'UTF-8') : strlen($s);
    }

    /* Текст в одну строку, без управляющих символов, обрезанный по длине. */
    function reso_clean($v, $max)
    {
        $s = trim(preg_replace('/[\x00-\x1F\x7F]+/u', ' ', (string)$v));
        $s = preg_replace('/\s{2,}/u', ' ', $s);
        if (function_exists('mb_substr')) $s = mb_substr($s, 0, $max, 'UTF-8'); else $s = substr($s, 0, $max);
        return $s;
    }

    /* Все заявки: массив [id, time(ISO), name, dept]. */
    function reso_read_all()
    {
        $file = reso_data_file();
        if (!is_file($file)) return [];
        $fh = fopen($file, 'r');
        if (!$fh) return [];
        flock($fh, LOCK_SH);
        $rows = [];
        while (($r = fgetcsv($fh, 0, ';', '"', '\\')) !== false) {
            if (count($r) < 4 || $r[0] === 'id') continue;
            $rows[] = ['id' => $r[0], 'time' => $r[1], 'name' => $r[2], 'dept' => $r[3]];
        }
        flock($fh, LOCK_UN);
        fclose($fh);
        return $rows;
    }

    function reso_append($name, $dept)
    {
        $file = reso_data_file();
        $fh = fopen($file, 'c+');
        if (!$fh) return false;
        flock($fh, LOCK_EX);
        fseek($fh, 0, SEEK_END);
        if (ftell($fh) === 0) fputcsv($fh, ['id', 'time', 'name', 'dept'], ';', '"', '\\');
        $id = bin2hex(random_bytes(6));
        fputcsv($fh, [$id, date('c'), $name, $dept], ';', '"', '\\');
        fflush($fh);
        flock($fh, LOCK_UN);
        fclose($fh);
        return $id;
    }

    function reso_delete($id)
    {
        $file = reso_data_file();
        if (!is_file($file)) return false;
        $fh = fopen($file, 'c+');
        if (!$fh) return false;
        flock($fh, LOCK_EX);
        $keep = [];
        $found = false;
        rewind($fh);
        while (($r = fgetcsv($fh, 0, ';', '"', '\\')) !== false) {
            if (count($r) >= 4 && $r[0] === $id) { $found = true; continue; }
            $keep[] = $r;
        }
        if ($found) {
            ftruncate($fh, 0);
            rewind($fh);
            foreach ($keep as $r) fputcsv($fh, $r, ';', '"', '\\');
            fflush($fh);
        }
        flock($fh, LOCK_UN);
        fclose($fh);
        return $found;
    }

    /* Простое ограничение частоты по IP (хранится только хеш адреса). */
    function reso_rate_ok()
    {
        $cfg = reso_config();
        $limit = isset($cfg['max_per_ip_per_hour']) ? (int)$cfg['max_per_ip_per_hour'] : 300;
        if ($limit <= 0) return true;
        $ip = isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : '';
        $key = substr(hash('sha256', $ip . '|' . __DIR__), 0, 16);
        $file = __DIR__ . '/data/rate.json';
        $fh = fopen($file, 'c+');
        if (!$fh) return true;
        flock($fh, LOCK_EX);
        $data = json_decode(stream_get_contents($fh), true);
        if (!is_array($data)) $data = [];
        $now = time();
        foreach ($data as $k => $list) {
            $data[$k] = array_values(array_filter($list, function ($t) use ($now) { return $t > $now - 3600; }));
            if (!$data[$k]) unset($data[$k]);
        }
        $ok = !isset($data[$key]) || count($data[$key]) < $limit;
        if ($ok) $data[$key][] = $now;
        ftruncate($fh, 0);
        rewind($fh);
        fwrite($fh, json_encode($data));
        flock($fh, LOCK_UN);
        fclose($fh);
        return $ok;
    }

    function reso_json($code, $data)
    {
        http_response_code($code);
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: no-store');
        header('X-Content-Type-Options: nosniff');
        echo json_encode($data, JSON_UNESCAPED_UNICODE);
        exit;
    }
}
