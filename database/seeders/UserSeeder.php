<?php

namespace Database\Seeders;

use App\VendorStatusEnum;
use App\Models\User;
use App\Models\Vendor;
use App\RolesEnum;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // User عادي
        User::factory()->create(['name' => 'User', 'email' => 'user@example.com'])
                       ->assignRole(RolesEnum::User->value);

        // 10 users عاديين
        for ($i = 0; $i < 10; $i++) {
            $u = User::factory()->create();
            $u->assignRole(RolesEnum::User->value);
        }

        // Admin 1
        User::factory()->create(['name' => 'Admin', 'email' => 'admin@example.com'])
                       ->assignRole(RolesEnum::Admin->value);

        // Admin 2
        User::factory()->create(['name' => 'Admin Two', 'email' => 'admin2@example.com'])
                       ->assignRole(RolesEnum::Admin->value);

        // Vendor معروف
        $vendor = User::factory()->create(['name' => 'Vendor', 'email' => 'vendor@example.com'])
                       ->assignRole(RolesEnum::Vendor->value);
        Vendor::create([
            'user_id'    => $vendor->id,
            'status'     => VendorStatusEnum::Approved->value,
            'store_name' => 'My Store',
        ]);

        // 5 vendors عشوائيين
        for ($i = 0; $i < 5; $i++) {
            $u = User::factory()->create();
            $u->assignRole(RolesEnum::Vendor->value);
            Vendor::create([
                'user_id'       => $u->id,
                'status'        => VendorStatusEnum::Approved->value,
                'store_name'    => fake()->company(),
                'store_address' => fake()->address(),
            ]);
        }
    }
}