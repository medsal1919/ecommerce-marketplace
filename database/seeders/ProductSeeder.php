<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use App\Models\User;
use App\ProductStatusEnum;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $vendors = User::role('Vendor')->get();
        $categories = Category::with('departement')->get();

        $products = [
            ['title' => 'iPhone 15 Pro', 'price' => 999.99, 'category' => 'Phones'],
            ['title' => 'Samsung Galaxy S24', 'price' => 849.99, 'category' => 'Phones'],
            ['title' => 'MacBook Pro M3', 'price' => 1999.99, 'category' => 'Laptops'],
            ['title' => 'Dell XPS 15', 'price' => 1299.99, 'category' => 'Laptops'],
            ['title' => 'Sony 4K TV 55"', 'price' => 699.99, 'category' => 'Smart TV'],
            ['title' => 'Nike Air Max', 'price' => 129.99, 'category' => 'Shoes'],
            ['title' => 'Adidas Hoodie', 'price' => 59.99, 'category' => 'Shirts'],
            ['title' => 'Levi\'s Jeans', 'price' => 79.99, 'category' => 'Pants'],
            ['title' => 'Summer Dress', 'price' => 49.99, 'category' => 'Dresses'],
            ['title' => 'Leather Handbag', 'price' => 149.99, 'category' => 'Bags'],
            ['title' => 'Sofa 3-Seater', 'price' => 599.99, 'category' => 'Sofa'],
            ['title' => 'Coffee Table', 'price' => 199.99, 'category' => 'Tables'],
            ['title' => 'Non-Stick Pan Set', 'price' => 89.99, 'category' => 'Cookware'],
            ['title' => 'Football Nike', 'price' => 39.99, 'category' => 'Balls'],
            ['title' => 'Yoga Mat Premium', 'price' => 29.99, 'category' => 'Yoga'],
            ['title' => 'Dumbbell Set 20kg', 'price' => 79.99, 'category' => 'Weights'],
            ['title' => 'The Great Gatsby', 'price' => 14.99, 'category' => 'Novels'],
            ['title' => 'Clean Code', 'price' => 39.99, 'category' => 'Programming'],
            ['title' => 'Laravel Up & Running', 'price' => 49.99, 'category' => 'Programming'],
            ['title' => 'Garden Tool Set', 'price' => 34.99, 'category' => 'Tools'],
        ];

        foreach ($products as $index => $data) {
            $category = $categories->firstWhere('name', $data['category']);
            if (!$category) continue;

            $vendor = $vendors[$index % count($vendors)];

            Product::create([
                'title'          => $data['title'],
                'slug'           => Str::slug($data['title']) . '-' . fake()->unique()->numberBetween(1, 9999),
                'description'    => fake()->paragraphs(2, true),
                'price'          => $data['price'],
                'quantity'       => fake()->numberBetween(5, 100),
                'status'         => ProductStatusEnum::Published->value,
                'departement_id' => $category->departement_id,
                'category_id'    => $category->id,
                'created_by'     => $vendor->id,
                'updated_by'     => $vendor->id,
            ]);
            
        }
    }
}