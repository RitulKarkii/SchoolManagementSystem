<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Classes extends Model
{
    protected $fillable = [
        'className',
        'section',
        'status'
    ];

    public function students()
{
    return $this->hasMany(User::class, 'classes_id')
                ->where('role', 'student');
}
}
