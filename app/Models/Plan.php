<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Plan extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'description',
        'features',
        'monthly_price',
        'yearly_price',
        'popular',
        'color',
        'order_num',
        'status',
    ];

    protected $casts = [
        'features' => 'array',
        'popular' => 'boolean',
        'monthly_price' => 'float',
        'yearly_price' => 'float',
        'order_num' => 'integer',
    ];
}
