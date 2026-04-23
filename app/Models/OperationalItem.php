<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class OperationalItem extends Model
{
    use HasFactory;

    protected $touches = ['operational'];

    protected $fillable = [
        'operational_id',
        'name',
        'quantity',
    ];

    public function operational()
    {
        return $this->belongsTo(Operational::class);
    }
}
