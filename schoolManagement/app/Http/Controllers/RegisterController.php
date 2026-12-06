<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class RegisterController extends Controller
{
    public function register(Request $request){
        $request->validate([
            'name'=>'required',
            'email'=>'required',
            'password'=>'required',
            // 'classes_id' => 'required|exists:classes,id',
            // 'role'=>'required|in:super_admin,admin,teacher,student,Parent,Accountant'
        ]);

        $userCount = User::count();

        if($userCount == 0){
               $role = "super_admin";

            //   if($superAdmin){
            //     return response()->json([
            //         'message' =>'super Admin already exist'
            //     ],400);
            //   }
        }else{
            $role = $request->role ?? "student";
        }
        // create user
            $user = User::create([
            'name'=>$request->name,
            'email'=>$request->email,
            'password'=> Hash::make($request->password),
            'role'=>$role,
            'classes_id' => $request->classes_id,
        ]);
        
        

        return response() -> json([
            'message'=>'User Register Successfully',
            'user'=>$user
        ],200);
    }

}
