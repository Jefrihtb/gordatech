<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Portfolio extends Model
{
    protected $fillable = [
        'name', 'category', 'challenge', 'work', 'result', 'image', 'client_logo'
    ];
}
