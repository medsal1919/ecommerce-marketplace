<?php

namespace App\Http\Controllers;

use App\Http\Resources\ProductListResource;
use App\Http\Resources\ProductResource;
use App\Models\Category;
use App\Models\Departement;
use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function home()
    {
        $products = Product::published()
            ->with(['user.vendor', 'departement', 'media'])
            ->paginate(12);


        return inertia('Home', [
            'products' => ProductListResource::collection($products),
        ]);
    }

    public function show(Product $product)
    {
        $product->load([
            'user',
            'departement',
            'media',
            'variationTypes.options.media',
            'variations.options',
        ]);

        return inertia('Product/Show', [
            'product'          => (new ProductResource($product))->resolve(),
            'variationOptions' => request('options', []),
        ]);
    }

    public function index(Request $request)
    {
        $query = Product::query()
            ->with(['media', 'departement', 'category', 'user']);

        if ($request->filled('department')) {
            $query->where('departement_id', $request->department);
        }

        if ($request->filled('category')) {
            $query->where('category_id', $request->category);
        }

        $products = $query
            ->latest()
            ->paginate(12)
            ->withQueryString();

        return inertia('Product/Index', [
            'products' => ProductResource::collection($products),

            'departments' => Departement::all(),

            'categories' => Category::all(),
        ]);
    }

}
