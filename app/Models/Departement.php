<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Departement extends Model
{
    public function categories() : HasMany
    {
        return $this->hasMany(Category::class);
    }

    protected static function boot()
    {
        parent::boot();

        static::deleting(function($departement) {
            $departement->categories()->update(['parent_id' => null]);
            $departement->categories()->delete();
        });
    }
}
