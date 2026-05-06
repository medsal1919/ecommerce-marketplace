import { useState, useMemo, useEffect } from 'react';
import { Head, router, usePage, useForm, Link } from '@inertiajs/react';
import { ShoppingCart, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import StoreNavbar from '@/components/store-navbar';
import Carousel from '@/components/Carousel';

// Types
interface Image {
    id: number;
    thumb: string;
    small: string;
    large: string;
}

interface VariationTypeOption {
    id: number;
    name: string;
    images: Image[];
}

interface VariationType {
    id: number;
    name: string;
    type: 'Select' | 'Radio' | 'Image';
    options: VariationTypeOption[];
}

interface Variation {
    id: number;
    variation_type_option_ids: number[];
    price: number;
    quantity: number | null;
}

interface Product {
    id: number;
    title: string;
    slug: string;
    description: string;
    price: number;
    quantity: number;
    image: string;
    images: Image[];
    user: { id: number; name: string };
    departement: { id: number; name: string };
    variationTypes: VariationType[];
    variations: Variation[];
}

// Helper
const arraysAreEqual = (a: any[], b: any[]): boolean => {
    if (a.length !== b.length) return false;
    return a.every((val, index) => val === b[index]);
};

export default function Show({
    product,
    variationOptions,
}: {
    product: Product;
    variationOptions: Record<number, number>;
}) {
    const { url } = usePage();

    const form = useForm({
        option_ids: {} as Record<string, number>,
        quantity: 1,
        price: product.price,
    });

    const [selectedOptions, setSelectedOptions] = useState<Record<number, VariationTypeOption>>({});

    const allVariationsSelected = useMemo(() => {
        return product.variationTypes.every(type => selectedOptions[type.id] !== undefined);
    }, [selectedOptions, product.variationTypes]);

    const images = useMemo((): Image[] => {
        for (let type of product.variationTypes) {
            const option = selectedOptions[type.id];
            if (option?.images.length > 0) return option.images;
        }
        return product.images;
    }, [selectedOptions, product]);

    const computedProduct = useMemo(() => {
        const selectedOptionIds = Object.values(selectedOptions)
            .map(op => op.id)
            .sort();

        for (let variation of (product.variations || [])) {  // ← أضف || []
            const optionIds = [...variation.variation_type_option_ids].sort();
            if (arraysAreEqual(selectedOptionIds, optionIds)) {
                return {
                    price: variation.price,
                    quantity: variation.quantity === null
                        ? Number.MAX_VALUE
                        : variation.quantity,
                };
            }
        }

        return {
            price: product.price,
            quantity: product.quantity,
        };
    }, [product, selectedOptions]);

    const getOptionIdsMap = (newOptions: object): Record<string, number> => {
        return Object.fromEntries(
            Object.entries(newOptions).map(([a, b]: [string, any]) => [a, b.id])
        );
    };

    const chooseOption = (
        typeId: number,
        option: VariationTypeOption | undefined,
        updateRouter: boolean = true
    ): void => {
        if (!option) return;

        setSelectedOptions(prev => {
            const newOptions = { ...prev, [typeId]: option };

            if (updateRouter) {
                router.get(url, {
                    options: getOptionIdsMap(newOptions),
                }, {
                    preserveScroll: true,
                    preserveState: true,
                });
            }

            return newOptions;
        });
    };

    useEffect(() => {
        for (let type of product.variationTypes) {
            const selectedOptionId = variationOptions[type.id];
            chooseOption(
                type.id,
                type.options.find(op => op.id == selectedOptionId),
                false
            );
        }
    }, []);

    useEffect(() => {
        const idsMap = Object.fromEntries(
            Object.entries(selectedOptions).map(([typeId, option]) =>
                [typeId, option.id]
            )
        );
        form.setData('option_ids', idsMap as Record<string, number>);
    }, [selectedOptions]);

    const onQuantityChange = (ev: React.ChangeEvent<HTMLSelectElement>): void => {
        form.setData('quantity', parseInt(ev.target.value));
    };

    const addToCart = (): void => {
        if (!allVariationsSelected) return;

        form.post(route('cart.store', product.id), {
            preserveScroll: true,
            preserveState: true,
        });
    };

    const renderProductVariationTypes = () => {
        return product.variationTypes.map(type => (
            <div key={type.id} className="mb-4">
                <h3 className="text-sm font-medium text-muted-foreground mb-2">
                    {type.name}
                </h3>

                <div className="flex flex-wrap gap-2">
                    {type.options.map(option => {
                        const isSelected = selectedOptions[type.id]?.id === option.id;

                        // Image type
                        if (type.type === 'Image') {
                            return (
                                <button
                                    key={option.id}
                                    onClick={() => chooseOption(type.id, option)}
                                    className={`
                                        w-12 h-12 rounded-lg overflow-hidden border-2 transition-all
                                        ${isSelected
                                            ? 'border-primary shadow-md scale-105'
                                            : 'border-border hover:border-primary/50'
                                        }
                                    `}
                                >
                                    {option.images[0] ? (
                                        <img
                                            src={option.images[0].thumb}
                                            alt={option.name}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <span className="text-xs">{option.name}</span>
                                    )}
                                </button>
                            );
                        }

                        // Select / Radio type
                        return (
                            <button
                                key={option.id}
                                onClick={() => chooseOption(type.id, option)}
                                className={`
                                    px-3 py-1.5 rounded-lg text-sm font-medium border transition-all
                                    ${isSelected
                                        ? 'bg-primary text-primary-foreground border-primary'
                                        : 'bg-background border-border hover:border-primary/50'
                                    }
                                `}
                            >
                                {option.name}
                            </button>
                        );
                    })}
                </div>
            </div>
        ));
    };

    const renderAddToCartButton = () => {
        if (computedProduct.quantity === 0) {
            return (
                <Button disabled className="w-full" size="lg">
                    Out of Stock
                </Button>
            );
        }

        if (product.variationTypes.length > 0 && !allVariationsSelected) {
            return (
                <Button disabled className="w-full" size="lg">
                    Please select all options
                </Button>
            );
        }

        const maxQty = Math.min(10, computedProduct.quantity);

        return (
            <div className="flex gap-3">
                <select
                    value={form.data.quantity}
                    onChange={onQuantityChange}
                    className="border border-border rounded-lg px-3 py-2 text-sm bg-background"
                >
                    {Array.from({ length: maxQty }, (_, i) => i + 1).map(qty => (
                        <option key={qty} value={qty}>{qty}</option>
                    ))}
                </select>

                <Button
                    onClick={addToCart}
                    disabled={form.processing}
                    className="flex-1 gap-2"
                    size="lg"
                >
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                </Button>
            </div>
        );
    };

    return (
        <>

            <Head title={product.title} />

            <div className="min-h-screen bg-background">
                <StoreNavbar />

                <div className="max-w-7xl mx-auto px-6 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                        {/* Carousel */}
                        <Carousel images={images} />

                        {/* Details */}
                        <div className="flex flex-col gap-6">

                            {/* Title */}
                            <div>
                                <h1 className="text-3xl font-bold tracking-tight">
                                    {product.title}
                                </h1>

                                <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground">

                                    <span className="flex items-center gap-1">
                                        <Store className="w-4 h-4" />
                                        by
                                        {product.user.vendor_id ? (
                                            <Link
                                                href={route('vendor.show', product.user.vendor_id)}
                                                className="font-medium text-foreground ml-1 hover:text-primary transition-colors"
                                            >
                                                {product.user.name}
                                            </Link>
                                        ) : (
                                            <span className="font-medium text-foreground ml-1">
                                                {product.user.name}
                                            </span>
                                        )}
                                    </span>

                                    <span className="flex items-center gap-1">
                                        in
                                        <Link
                                            href={route('products.index', {
                                                department: product.departement.id,
                                            })}
                                            className="font-medium text-foreground hover:text-primary transition-colors"
                                        >
                                            {product.departement.name}
                                        </Link>
                                    </span>

                                </div>
                            </div>

                            {/* Price */}
                            <div className="flex items-baseline gap-2">
                                <span className="text-4xl font-bold">
                                    ${Number(computedProduct.price).toFixed(2)}
                                </span>
                                {computedProduct.quantity !== Number.MAX_VALUE && (
                                    <Badge variant="secondary">
                                        {computedProduct.quantity} left
                                    </Badge>
                                )}
                            </div>

                            {/* Variation Types */}
                            {renderProductVariationTypes()}

                            {/* Add to Cart */}
                            {renderAddToCartButton()}

                            {/* Description */}
                            <div className="border-t pt-6">
                                <h2 className="font-semibold mb-2">Description</h2>
                                <p className="text-muted-foreground leading-relaxed">
                                    {product.description}
                                </p>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}