<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class VendorResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,

            'store_name' => $this->store_name,
            'slug'       => $this->slug,
            'description'=> $this->description,

            // 'logo' => $this->resource->getFirstMediaUrl('logo'),
           

            'user' => [
                'id'   => $this->user?->id,
                'name' => $this->user?->name,
                'email'=> $this->user?->email,
            ],

            'products' => ProductResource::collection(
                $this->whenLoaded('products')
            ),

            'products_count' => $this->whenLoaded('products', function () {
                return $this->products->count();
            }),

            'created_at' => $this->created_at?->format('Y-m-d'),
        ];
    }
}