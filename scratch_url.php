<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\Storage;
echo "URL for 'project/test.png': " . Storage::disk('public')->url('project/test.png') . "\n";
echo "APP_URL: " . config('app.url') . "\n";
