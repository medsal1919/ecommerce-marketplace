<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'          => $this->id,
            'title'       => $this->title,
            'slug'        => $this->slug,
            'description' => $this->description,
            'price'       => $this->price,
            'quantity'    => $this->quantity,
            'image'       => $this->getFirstMediaUrl('images'),
            
            'images' => $this->getMedia('images')->map(fn($image) => [
                'id'    => $image->id,
                'thumb' => $image->getUrl('thumb'),
                'small' => $image->getUrl('small'),
                'large' => $image->getUrl('large'),
            ]),

            'user' => [
                'id'   => $this->user->id,
                'name' => $this->user->name,
                'vendor_id' => $this->user->vendor?->user_id,
            ],

            'departement' => [
                'id'   => $this->departement->id,
                'name' => $this->departement->name,
            ],

            'variationTypes' => $this->variationTypes->map(fn($type) => [
                'id'      => $type->id,
                'name'    => $type->name,
                'type'    => $type->type,
                'options' => $type->options->map(fn($option) => [
                    'id'     => $option->id,
                    'name'   => $option->name,
                    'images' => $option->getMedia('images')->map(fn($image) => [
                        'id'    => $image->id,
                        'thumb' => $image->getUrl('thumb'),
                        'small' => $image->getUrl('small'),
                        'large' => $image->getUrl('large'),
                    ]),
                ]),
            ]),

            'variations' => $this->variations->map(fn($variation) => [
                'id'                        => $variation->id,
                'variation_type_option_ids' => $variation->options->pluck('id')->toArray(),
                'quantity'                  => $variation->quantity,
                'price'                     => $variation->price,
            ])->values()->toArray(),
        ];
    }
}