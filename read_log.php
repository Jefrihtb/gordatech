<?php
$lines = file('storage/logs/laravel.log');
foreach ($lines as $i => $line) {
    if (strpos($line, 'local.ERROR') !== false) {
        echo "\n---\n" . implode('', array_slice($lines, $i, 10));
    }
}
