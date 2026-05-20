<?php

namespace App\Filament\Resources\Products;

use App\Filament\Resources\Products\Pages\ManageProductImages;
use App\Filament\Resources\Products\Pages\ManageProductVariations;
use App\Filament\Resources\Products\Pages\ManageProductVariationTypes;
use App\RolesEnum;
use App\VendorStatusEnum;
use BackedEnum;
use Filament\Facades\Filament;
use Filament\Pages\Enums\SubNavigationPosition;
use Filament\Pages\Page;
use Filament\Support\Icons\Heroicon;
use App\Filament\Resources\Products\Pages\CreateProduct;
use App\Filament\Resources\Products\Pages\EditProduct;
use App\Filament\Resources\Products\Pages\ListProducts;
use App\Models\Category;
use App\Models\Departement;
use App\Models\Product;
use App\ProductStatusEnum;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Tables\Columns\SpatieMediaLibraryImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Str;

class ProductResource extends Resource
{
    protected static ?string $model = Product::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedShoppingBag;

    protected static ?SubNavigationPosition $subNavigationPosition = SubNavigationPosition::End;
    public static function form(Schema $schema): Schema
    {
        return $schema->components([

            TextInput::make('title')
                ->required()
                ->maxLength(2000)
                ->live(onBlur: true)
                ->afterStateUpdated(fn($state, callable $set) =>
                    $set('slug', Str::slug($state))
                ),

            TextInput::make('slug')
                ->required()
                ->maxLength(2000)
                ->unique(ignoreRecord: true),

            Textarea::make('description')
                ->required()
                ->columnSpanFull(),

            Select::make('departement_id')
                ->label('Departement')
                ->options(Departement::pluck('name', 'id'))
                ->required()
                ->searchable()
                ->preload()
                ->live()
                ->afterStateUpdated(fn(callable $set) => $set('category_id', null)),

            Select::make('category_id')
                ->label('Category')
                ->options(fn($get) =>
                    Category::where('departement_id', $get('departement_id'))
                        ->pluck('name', 'id')
                )
                ->required()
                ->searchable()
                ->preload(),

            TextInput::make('price')
                ->required()
                ->numeric()
                ->prefix('$'),

            TextInput::make('quantity')
                ->numeric()
                ->required(),
                

            Select::make('status')
                ->options(ProductStatusEnum::labels())
                ->default(ProductStatusEnum::Draft->value)
                ->required(),

        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->recordUrl(fn($record) => \App\Filament\Resources\Products\ProductResource::getUrl('edit', ['record' => $record]))
            ->columns([
                SpatieMediaLibraryImageColumn::make('images')
                    ->collection('images')
                    ->label('images')
                    ->conversion('thumb')
                    ->limit(1), 

                TextColumn::make('title')
                    ->searchable()
                    ->sortable()
                    ->limit(50),

                TextColumn::make('departement.name')
                    ->sortable(),

                TextColumn::make('category.name')
                    ->sortable(),

                TextColumn::make('price')
                    ->money('USD')
                    ->sortable(),

                TextColumn::make('quantity')
                    ->sortable(),

                TextColumn::make('status')
                    ->badge()
                    ->color(fn($state) => match($state) {
                        'draft'     => 'gray',
                        'published' => 'success',
                    }),

                TextColumn::make('created_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->actions([
                EditAction::make(),
                DeleteAction::make(),
                \Filament\Actions\Action::make('view')
                    ->label('View')
                    ->icon('heroicon-o-eye')
                    ->url(fn($record) => route('products.show', $record->slug))
                    ->openUrlInNewTab(),
            ])
            ->bulkActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index'  => ListProducts::route('/'),
            'create' => CreateProduct::route('/create'),
            'edit'   => EditProduct::route('/{record}/edit'),
            'images' => ManageProductImages::route('/{record}/images'),
            'variation-types' => ManageProductVariationTypes::route('/{record}/variation-types'),
            'variations' => ManageProductVariations::route('/{record}/variations'),
        ];
    }

    public static function getRecordSubNavigation(Page $page) : array
    {
        return $page->generateNavigationItems([
            EditProduct::class,
            ManageProductImages::class,
            ManageProductVariationTypes::class,
            ManageProductVariations::class,
        ]);
    }

    public static function canViewAny(): bool
    {
        $user = Filament::auth()->user();
        if ($user->hasRole(RolesEnum::Admin)) return true;
        return $user->hasRole(RolesEnum::Vendor)
            && $user->vendor?->status === VendorStatusEnum::Approved->value;
    }


    public static function getEloquentQuery(): Builder
    {
        
        $query = parent::getEloquentQuery();

        $user = auth()->user();


        // Admin يرى كل المنتجات
        if ($user->hasRole(RolesEnum::Admin)) {
            return $query;
        }

        // Vendor يرى فقط منتجاته
        return $query->where('created_by', $user->id);
    }

    public static function canCreate(): bool
    {
        $user = Filament::auth()->user();
        
        // Admin لا يمكنه إنشاء منتجات
        if ($user->hasRole(RolesEnum::Admin)) return false;
        
        return $user->hasRole(RolesEnum::Vendor)
            && $user->vendor?->status === VendorStatusEnum::Approved->value;
    }


    
}