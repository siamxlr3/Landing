<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

use App\Http\Controllers\Api\OperationalController;
use App\Http\Controllers\Api\ProjectController;
use App\Http\Controllers\Api\BoardController;
use App\Http\Controllers\Api\ClientController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\AboutController;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Api\PlanController;
use App\Http\Controllers\Api\AiController;

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::apiResource('operationals', OperationalController::class);
Route::apiResource('projects', ProjectController::class);
Route::apiResource('boards', BoardController::class);
Route::apiResource('clients', ClientController::class);
Route::apiResource('contacts', ContactController::class);
Route::apiResource('abouts', AboutController::class);
Route::apiResource('services', ServiceController::class);
Route::apiResource('plans', PlanController::class);

Route::get('active-about', [AboutController::class, 'getActive']);
Route::get('active-services', [ServiceController::class, 'getActive']);
Route::get('active-plans', [PlanController::class, 'getActive']);
Route::get('operational-stats', [OperationalController::class, 'getStats']);

// AI Intelligence Routes
Route::prefix('ai')->group(function () {
    Route::post('ask', [AiController::class, 'ask']);
    Route::get('history', [AiController::class, 'history']);
    Route::post('reset', [AiController::class, 'reset']);
});
