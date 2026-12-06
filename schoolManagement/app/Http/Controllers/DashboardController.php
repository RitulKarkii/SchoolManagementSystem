<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Storage;

class DashboardController extends Controller
{
    public function dashboard(){
         $data = User::all();

    return response()->json($data);
    }

    public function teacher(){
        $teacherdata = User::where("role","teacher")->get();

        return response()->json($teacherdata);
    }

    // public function delete($id){
        
    // }

    public function student(){
        $studentData = User::where("role","student")->with('schoolClass')
        ->get();

        return response()->json([
            'data'=>$studentData,
        ]);
    }

    public function uploadImage(Request $request){
        $request->validate([
            'image'=>'required|image|mimes:jpg,jpeg,png,webp|max:2048',
            'id'=>'required|exists:users,id',
        ]);

            $path = $request->file('image')->store('user','public');

            $user = User::findOrFail($request->id);
            $user->image = $path;
            $user->save();

            return response()->json([
                'message'=>'Image Uploaded',
                'path'=>$user->image
            ],200);
    }

    public function profile($id){
        $user = User::findOrFail($id);

        return response()->json([
            'image'=>$user->image
        ]);
    }

    public function updateProfile(Request $request, $id){
        // dd('Return statement reached', $user->image);
        $user = User::findOrFail($id);

        $request->validate([
            'image'=>'required|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        $path = $request->file('image')->store('user','public');
        $user->image = $path;
        $user->save();


        return response()->json([
            'message'=>"Image Updated Successfully",
            'path'=>$user->image
        ],200);
    }
}
