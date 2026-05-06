<?php

namespace App\Filament\Resources\Products\Pages;

use App\ProductVariationTypesEnum;
use App\Filament\Resources\Products\ProductResource;
use BackedEnum;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\CreateAction;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\SpatieMediaLibraryFileUpload;
use Filament\Forms\Components\TextInput;
use Filament\Resources\Pages\ManageRelatedRecords;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;

class ManageProductVariationTypes extends ManageRelatedRecords
{
    protected static string $resource = ProductResource::class;

    protected static string $relationship = 'variationTypes';

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedRectangleStack;

    public static function getNavigationLabel(): string
    {
        return 'Variation Types';
    }

    public function form(Schema $schema): Schema
    {
        return $schema->components([
            TextInput::make('name')
                ->required()
                ->maxLength(255)
                ->columnSpanFull(),

            Select::make('type')
                ->options(ProductVariationTypesEnum::labels())
                ->required()
                ->default(ProductVariationTypesEnum::Select->value),

            Repeater::make('options')
                ->relationship('options')
                ->schema([
                    TextInput::make('name')
                        ->required()
                        ->maxLength(255),

                    SpatieMediaLibraryFileUpload::make('image')
                        ->disk('public')
                        ->collection('images')
                        ->image()
                        ->multiple()
                        ->conversion('thumb')
                        ->hidden(fn($get) => $get('../../type') !== 'Image'),
                ])
                ->columnSpanFull(),
        ]);
    }

    public function table(Table $table): Table
    {
        return $table
            ->recordTitleAttribute('name')
            ->columns([
                TextColumn::make('name')
                    ->searchable(),

                TextColumn::make('type')
                    ->badge(),

                TextColumn::make('options.name')
                    ->badge()
                    ->separator(','),
            ])
            ->headerActions([
                CreateAction::make(),
            ])
            ->recordActions([
                EditAction::make(),
                DeleteAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }
}