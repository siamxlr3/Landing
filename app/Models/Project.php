<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Project extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'title',
        'description',
        'efficiency',
        'name',
        'objective',
        'image',
        'status',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array
     */
    protected $casts = [
        'efficiency' => 'decimal:2',
    ];

    /**
     * Appends the image URL to the serialized output.
     */
    protected $appends = ['image_url'];

    /**
     * Get the full URL for the project image.
     */
    public function getImageUrlAttribute(): ?string
    {
        if (!$this->image) {
            return null;
        }

        // If it's already a full URL (like from Unsplash in our seeder), return it directly
        if (filter_var($this->image, FILTER_VALIDATE_URL)) {
            return $this->image;
        }

        // Return the full URL using the storage disk helper
        return Storage::disk('public')->url($this->image);
    }
}
