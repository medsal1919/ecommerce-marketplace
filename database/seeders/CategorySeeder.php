<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Departement;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            // Electronics
            'Electronics' => [
                ['name' => 'Phones', 'children' => ['Samsung', 'iPhone', 'Xiaomi']],
                ['name' => 'Laptops', 'children' => ['Gaming', 'Business', 'Ultrabook']],
                ['name' => 'TVs', 'children' => ['Smart TV', '4K TV', 'OLED']],
            ],
            // Fashion
            'Fashion' => [
                ['name' => 'Men', 'children' => ['Shirts', 'Pants', 'Shoes']],
                ['name' => 'Women', 'children' => ['Dresses', 'Bags', 'Heels']],
                ['name' => 'Kids', 'children' => ['Boys', 'Girls', 'Baby']],
            ],
            // Home & Garden
            'Home & Garden' => [
                ['name' => 'Furniture', 'children' => ['Sofa', 'Beds', 'Tables']],
                ['name' => 'Kitchen', 'children' => ['Cookware', 'Appliances', 'Utensils']],
                ['name' => 'Garden', 'children' => ['Plants', 'Tools', 'Seeds']],
            ],
            // Sports
            'Sports' => [
                ['name' => 'Football', 'children' => ['Balls', 'Shoes', 'Jerseys']],
                ['name' => 'Fitness', 'children' => ['Weights', 'Treadmills', 'Yoga']],
                ['name' => 'Swimming', 'children' => ['Swimwear', 'Goggles', 'Fins']],
            ],
            // Books
            'Books' => [
                ['name' => 'Fiction', 'children' => ['Novels', 'Sci-Fi', 'Fantasy']],
                ['name' => 'Non-Fiction', 'children' => ['Biography', 'History', 'Science']],
                ['name' => 'Education', 'children' => ['Math', 'Programming', 'Languages']],
            ],
        ];

        foreach ($categories as $departementName => $cats) {
            $departement = Departement::where('name', $departementName)->first();

            if (!$departement) continue;

            foreach ($cats as $cat) {
                $parent = Category::create([
                    'name'          => $cat['name'],
                    'slug'          => str($cat['name'])->slug(),
                    'departement_id' => $departement->id,
                    'active'        => true,
                ]);

                foreach ($cat['children'] as $child) {
                    Category::create([
                        'name'          => $child,
                        'slug'          => str($child)->slug(),
                        'departement_id' => $departement->id,
                        'parent_id'     => $parent->id,
                        'active'        => true,
                    ]);
                }
            }
        }
    }
}