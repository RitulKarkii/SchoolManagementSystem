<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use App\Models\User;

class LoginController extends Controller
{
    public function login(Request $request){
        $request->validate([
            'email'=>'required',
            'password'=>'required'
        ]);

        $credentials = $request->only('email','password');

        if(Auth::attempt($credentials)){
            $user = Auth::user();
            $token = $user->createToken("api-token")->plainTextToken;

            return response()->JSON([
            'message'=>'Login Successfully',
            'user'=>$user,
            'token'=>$token
        ]);
        }

        return response()->json([
            'message'=>'Invalid email and password'
        ],401);
    }
}
