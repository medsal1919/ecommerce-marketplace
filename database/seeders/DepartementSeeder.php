<?php

namespace Database\Seeders;

use App\Models\Departement;
use Illuminate\Database\Seeder;

class DepartementSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $departements = [
            [
                'name'             => 'Electronics',
                'slug'             => 'electronics',
                'meta_title'       => 'Electronics - Best Deals',
                'meta_description' => 'Shop the best electronics online',
                'active'           => true,
            ],
            [
                'name'             => 'Fashion',
                'slug'             => 'fashion',
                'meta_title'       => 'Fashion - Latest Trends',
                'meta_description' => 'Discover the latest fashion trends',
                'active'           => true,
            ],
            [
                'name'             => 'Home & Garden',
                'slug'             => 'home-garden',
                'meta_title'       => 'Home & Garden - Best Products',
                'meta_description' => 'Everything for your home and garden',
                'active'           => true,
            ],
            [
                'name'             => 'Sports',
                'slug'             => 'sports',
                'meta_title'       => 'Sports - Equipment & Apparel',
                'meta_description' => 'Shop sports equipment and apparel',
                'active'           => true,
            ],
            [
                'name'             => 'Books',
                'slug'             => 'books',
                'meta_title'       => 'Books - Wide Selection',
                'meta_description' => 'Browse our wide selection of books',
                'active'           => true,
            ],
        ];

        foreach ($departements as $departement) {
            Departement::create($departement);
        }
    }
}
