<?php

namespace App\Filament\Resources\Products\Pages;

use App\Filament\Resources\Products\ProductResource;
use Filament\Forms\Components\SpatieMediaLibraryFileUpload;
use Filament\Forms\Form;
use Filament\Resources\Pages\EditRecord;
use Filament\Support\Icons\Heroicon;
use BackedEnum;

class ManageProductImages extends EditRecord
{
    protected static string $resource = ProductResource::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedPhoto;

    public static function getNavigationLabel(): string
    {
        return 'Product Images';
    }

    public function getTitle(): string
    {
        return 'Product Images';
    }

    public function form(\Filament\Schemas\Schema $schema): \Filament\Schemas\Schema
    {
        return $schema->components([
            SpatieMediaLibraryFileUpload::make('images')
                ->disk('public')
                ->collection('images')
                ->multiple()
                ->openable()
                ->panelLayout('grid')
                ->preserveFilenames()
                ->reorderable()
                ->conversion('thumb')
                ->image()
                ->columnSpanFull(),
        ]);
    }
}