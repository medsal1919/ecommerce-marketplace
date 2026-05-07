<?php

namespace App\Filament\Widgets;

use App\Models\Product;
use App\Models\User;
use App\Models\Vendor;
use App\RolesEnum;
use App\VendorStatusEnum;
use Filament\Facades\Filament;
use Filament\Widgets\StatsOverviewWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class AdminStatsOverview extends StatsOverviewWidget
{
    protected function getStats(): array
    {
        return [
            Stat::make('Total Users', User::role(RolesEnum::User->value)->count())
                ->description('Registered users')
                ->color('primary')
                ->icon('heroicon-o-users'),

            Stat::make('Total Vendors', Vendor::count())
                ->description('All vendors')
                ->color('warning')
                ->icon('heroicon-o-building-storefront'),

            Stat::make('Total Admins', User::role(RolesEnum::Admin->value)->count())
                ->description('Platform admins')
                ->color('danger')
                ->icon('heroicon-o-shield-check'),

            Stat::make('Pending Vendors', Vendor::where('status', VendorStatusEnum::Pending->value)->count())
                ->description('Waiting for approval')
                ->color('danger')
                ->icon('heroicon-o-clock'),

            Stat::make('Total Products', Product::count())
                ->description('All products')
                ->color('success')
                ->icon('heroicon-o-shopping-bag'),
        ];
    }

    public static function canView(): bool
    {
        return Filament::auth()->user()->hasRole(RolesEnum::Admin);
    }
}