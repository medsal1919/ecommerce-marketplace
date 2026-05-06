<?php

namespace App\Filament\Widgets;

use App\Models\Product;
use App\ProductStatusEnum;
use App\RolesEnum;
use Filament\Facades\Filament;
use Filament\Widgets\StatsOverviewWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class VendorStatsOverview extends StatsOverviewWidget
{
    protected function getStats(): array
    {
        $user = Filament::auth()->user();

        $totalProducts = Product::where('created_by', $user->id)->count();
        
        $publishedProducts = Product::where('created_by', $user->id)
            ->where('status', ProductStatusEnum::Published->value)
            ->count();
        
        $draftProducts = Product::where('created_by', $user->id)
            ->where('status', ProductStatusEnum::Draft->value)
            ->count();

        return [
            Stat::make('Total Products', $totalProducts)
                ->description('All your products')
                ->color('primary')
                ->icon('heroicon-o-shopping-bag'),

            Stat::make('Published', $publishedProducts)
                ->description('Live products')
                ->color('success')
                ->icon('heroicon-o-check-circle'),

            Stat::make('Drafts', $draftProducts)
                ->description('Unpublished products')
                ->color('gray')
                ->icon('heroicon-o-pencil'),
        ];
    }

    public static function canView(): bool
    {
        return Filament::auth()->user()->hasRole(RolesEnum::Vendor);
    }
}