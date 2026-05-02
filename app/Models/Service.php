<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    protected $fillable = ['title', 'desc', 'items', 'icon', 'result'];

    protected $casts = [
        'items' => 'array',
    ];
}
