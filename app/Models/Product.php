<?php

namespace App\Models;

use App\ProductStatusEnum;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;
use Spatie\MediaLibrary\MediaCollections\Models\Media;

class Product extends Model implements HasMedia
{
    use InteractsWithMedia;

    public function registerMediaCollections(): void
    {
        $this->addMediaCollection('images');
    }

    public function registerMediaConversions(?Media $media = null): void
    {
        $this->addMediaConversion('thumb')
            ->width(100);

        $this->addMediaConversion('small')
            ->width(480);

        $this->addMediaConversion('large')
            ->width(1200);
    }
    public function user(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }
    public function departement()
    {
        return $this->belongsTo(Departement::class);
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function variations(): \Illuminate\Database\Eloquent\Relations\HasMany
    {
        return $this->hasMany(ProductVariation::class);
    }

    public function variationTypes(): \Illuminate\Database\Eloquent\Relations\HasMany
    {
        return $this->hasMany(VariationType::class);
    }

    public function scopeForVendor(Builder $query){
        return $query->where('created_by' , auth()->user()->id);
    }

    public function scopePublished(Builder $query){
        return $query->where('status' , ProductStatusEnum::Published);
    }

    public function getPriceForOptions(array $optionIds): float
    {
        sort($optionIds);

        $variation = $this->variations()
            ->whereHas('options', function ($query) use ($optionIds) {
                $query->whereIn('variation_type_option_id', $optionIds)
                    ->havingRaw('COUNT(*) = ?', [count($optionIds)]);
            })
            ->first();

        return $variation ? (float) $variation->price : (float) $this->price;
    }

    public function vendor(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Vendor::class, 'created_by', 'user_id');
    }

    public function scopeVisible($query)
    {
        return $query
            ->where('status', 'published')
            ->whereHas('user.vendor', function ($q) {
                $q->where('status', 'approved');
            });
    }
}
