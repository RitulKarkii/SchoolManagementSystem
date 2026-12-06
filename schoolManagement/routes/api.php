<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\RegisterController;
use App\Http\Controllers\LoginController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\EditController;
use App\Http\Controllers\ClassesController;



Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::post("/register",[RegisterController::class,'register']);
Route::post("/login",[LoginController::class,'login']);
Route::get("/dashboard",[DashboardController::class,'dashboard']);
Route::get("/teacherDashboard",[DashboardController::class,'teacher']);
Route::delete("/deleteTeacher/{id}",[DashboardController::class,'delete']);
Route::get("/studentDashboard",[DashboardController::class,'student']);
Route::get("/edit/{id}",[EditController::class,'edit']);
Route::put("/update/{id}",[EditController::class,'update']);
Route::delete("/delete/{id}",[EditController::class,'delete']);
Route::post('/logout', [EditController::class, 'logout'])
    ->middleware('auth:sanctum');
Route::post('/upload-image', [
    DashboardController::class,
    'uploadImage'
]);

Route::get('/profile/{id}',[DashboardController::class,'profile']);
Route::post('/updateProfile/{id}', [DashboardController::class, 'updateProfile']);
Route::post('/classes',[ClassesController::class,'classes']);
Route::get('/getData',[ClassesController::class,'getData']);
Route::put("/updateClasses/{id}",[ClassesController::class,'updateClasses']);
Route::delete("/deleteClass/{id}",[ClassesController::Class,'delete']);




