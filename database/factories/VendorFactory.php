<?php

namespace Database\Factories;

use App\VendorStatusEnum;
use Illuminate\Database\Eloquent\Factories\Factory;

class VendorFactory extends Factory
{
    public function definition(): array
    {
        return [
            'store_name'    => fake()->company(),
            'store_address' => fake()->address(),
            'status'        => VendorStatusEnum::Approved->value,
        ];
    }
}