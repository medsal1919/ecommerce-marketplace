<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class DepartementFactory extends Factory
{
    public function definition(): array
    {
        return [
            'name' => fake()->unique()->randomElement([
                'Electronics', 'Clothing', 'Books', 'Sports', 
                'Home & Garden', 'Beauty', 'Toys', 'Automotive',
                'Food & Grocery', 'Health'
            ]),
        ];
    }
}