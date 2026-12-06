<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;

class EditController extends Controller
{
    public function edit($id){
        $data = User::findOrFail($id);

        return response()->json($data);
    }

    public function update(Request $request,$id){
         $user = User::findOrFail($id);
         $request->validate([
            'name'=>'required',
            'email'=>'required',
            "role"=>'required',
            'classes_id' => 'nullable|exists:classes,id'
         ]);
         $user->name = $request->name;
         $user->email = $request->email;
         $user->role = $request->role;
         $user->classes_id = $request->classes_id;
         $user->save();

         return response()->json(['data'=>$user]);
    }

    public function delete($id){
        $deleted = User::destroy($id);

        if($deleted){
            return response()->json([
                'success'=>true,
                'message'=>'User deleted Successfully'
            ],200);
        }

        return response()->json([
            'success'=>false,
            'message'=>'User not found'
        ],404);

    }

    public function logout(Request $request){
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'messgae'=>'logout successfully',
        ]);
    }
}
