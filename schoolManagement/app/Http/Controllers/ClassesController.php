<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Classes;

class ClassesController extends Controller
{
    public function classes(Request $request){
        $request->validate([
            'className' =>'required',
            'section' =>'required',
            'status' =>'required'
        ]);

        $totalStudents = User::where('role', 'student')->count();

        $classes = Classes::create([
            'className' => $request->className,
            'section'=>$request->section,
            'status'=>$request->status
        ]);

        return response()->json([
            'message'=>'class added successfully',
            'data'=>$classes,
            'totalStudents'=>$totalStudents
        ],200);

        
    }

    public function getData(){
         $data = Classes::withCount('students')->get();

        return response()->json([
            'message'=>'all data',
            'data'=>$data
        ]);
    }

    public function updateClasses(Request $request,$id){
        $classes = Classes::findOrFail($id);

        $request->validate([
            'className'=>'required',
            'section'=>'required',
            'status'=>'required',
        ]);

        $classes->className = $request->className;
        $classes->section = $request->section;
        $classes->status = $request->status;
        $classes->save();

        return response()->json([
            'message'=>'class update Successfully',
            'data'=>$classes
        ]);
    }

    public function delete($id){
        $data = Classes::destroy($id);

        if($data){
            return response()->json([
                'message'=>'Class Deleted Successfully!',
                'success'=>true,
            ],200);
        }else{
            return response()->json([
                'success'=>false,
                'message'=>'Somthing went wrong'
            ],404);
        }
    }

}
