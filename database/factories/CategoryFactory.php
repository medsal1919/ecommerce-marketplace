<?php

namespace Database\Factories;

use App\Models\Departement;
use Illuminate\Database\Eloquent\Factories\Factory;

class CategoryFactory extends Factory
{
    public function definition(): array
    {
        return [
            'name'           => fake()->unique()->word(),
            'departement_id' => Departement::inRandomOrder()->first()->id,
        ];
    }
}