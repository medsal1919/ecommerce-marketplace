<?php

namespace Database\Factories;

use App\Models\Category;
use App\Models\Departement;
use App\Models\User;
use App\ProductStatusEnum;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class ProductFactory extends Factory
{
    public function definition(): array
    {
        $title = fake()->unique()->words(3, true);

        $departement = Departement::inRandomOrder()->first();
        $category    = Category::where('departement_id', $departement->id)
                                ->inRandomOrder()->first();

        return [
            'title'          => ucfirst($title),
            'slug'           => Str::slug($title) . '-' . fake()->unique()->numberBetween(1, 9999),
            'description'    => fake()->paragraphs(2, true),
            'price'          => fake()->randomFloat(2, 5, 500),
            'quantity'       => fake()->numberBetween(0, 100),
            'status'         => ProductStatusEnum::Published->value,
            'departement_id' => $departement->id,
            'category_id'    => $category?->id ?? $category->id,
            'created_by'     => User::role('Vendor')->inRandomOrder()->first()->id,
        ];
    }
}