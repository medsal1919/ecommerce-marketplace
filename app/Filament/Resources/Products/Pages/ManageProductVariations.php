<?php

namespace App\Filament\Resources\Products\Pages;

use App\Filament\Resources\Products\ProductResource;
use BackedEnum;
use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Resources\Pages\EditRecord;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;

class ManageProductVariations extends EditRecord
{
    protected static string $resource = ProductResource::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedSquares2x2;

    public static function getNavigationLabel(): string
    {
        return 'Variations';
    }

    public function getTitle(): string
    {
        return 'Variations';
    }

    public function form(Schema $schema): Schema
    {
        $product = $this->getRecord();
        $variationTypes = $product->variationTypes()->with('options')->get();

        return $schema->components([
            Repeater::make('variations')
                ->label('Variations')
                ->schema([
                    ...$variationTypes->map(fn($type) =>
                        Select::make('option_' . $type->id)
                                ->label($type->name)
                                ->options($type->options->pluck('name', 'id'))
                                ->required()
                                ->dehydrated(true)
                        )->toArray(),

                    TextInput::make('price')
                        ->numeric()
                        ->prefix('$')
                        ->nullable(),

                    TextInput::make('quantity')
                        ->numeric()
                        ->nullable(),
                ])
                ->columnSpanFull()
                ->addable(false)   // لا يضيف يدوياً
                ->deletable(false) // لا يحذف يدوياً
                ->reorderable(false),
        ]);
    }

    protected function mutateFormDataBeforeFill(array $data): array
    {
        $product = $this->getRecord();
        $variationTypes = $product->variationTypes()->with('options')->get();

        // بناء arrays لكل type
        $optionArrays = $variationTypes->mapWithKeys(fn($type) => [
            'option_' . $type->id => $type->options->pluck('id')->toArray()
        ])->toArray();

        // توليد كل الـ combinations
        $combinations = $this->cartesianProduct($optionArrays);

        // الـ variations الموجودة في DB
        $existing = $product->variations()
            ->with('options')
            ->get()
            ->map(function ($variation) use ($variationTypes) {
                $row = [
                    'price'    => $variation->price,
                    'quantity' => $variation->quantity,
                ];
                foreach ($variationTypes as $type) {
                    $option = $variation->options
                        ->whereIn('id', $type->options->pluck('id'))
                        ->first();
                    $row['option_' . $type->id] = $option?->id;
                }
                return $row;
            })->toArray();

        // دمج الجديدة مع الموجودة
        $data['variations'] = $this->mergeCartesianWithExisting($combinations, $existing);

        return $data;
    }

    protected function handleRecordUpdate($record, array $data): \Illuminate\Database\Eloquent\Model
    {
        $product = $this->getRecord();

        // احذف القديمة
        $product->variations()->each(function ($variation) {
            $variation->options()->detach();
            $variation->delete();
        });

        // أنشئ الجديدة
        foreach ($data['variations'] as $variationData) {
            $variation = $product->variations()->create([
                'price'    => $variationData['price'] ?? null,
                'quantity' => $variationData['quantity'] ?? null,
            ]);

            $optionIds = collect($variationData)
                ->filter(fn($value, $key) => str_starts_with($key, 'option_'))
                ->values()
                ->toArray();

            $variation->options()->sync($optionIds);
        }

        return $product;
    }

    private function cartesianProduct(array $arrays): array
    {
        $result = [[]];
        foreach ($arrays as $key => $values) {
            $temp = [];
            foreach ($result as $combination) {
                foreach ($values as $value) {
                    $temp[] = $combination + [$key => $value];
                }
            }
            $result = $temp;
        }
        return $result;
    }

    private function mergeCartesianWithExisting(array $combinations, array $existing): array
    {
        return collect($combinations)->map(function ($combination) use ($existing) {
            $match = collect($existing)->first(function ($item) use ($combination) {
                foreach ($combination as $key => $value) {
                    if (($item[$key] ?? null) != $value) return false;
                }
                return true;
            });

            return array_merge($combination, [
                'price'    => $match['price'] ?? $this->getRecord()->price,
                'quantity' => $match['quantity'] ?? null,
            ]);
        })->toArray();
    }
}