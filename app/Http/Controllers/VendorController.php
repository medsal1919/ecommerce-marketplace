<?php

namespace App\Http\Controllers;

use App\Http\Resources\ProductResource;
use App\Http\Resources\VendorResource;
use App\Models\Product;
use App\RolesEnum;
use App\VendorStatusEnum;
use App\Models\Vendor;
use Illuminate\Http\Request;

class VendorController extends Controller
{
    public function store(Request $request)
    {
        if ($request->user()->vendor) {
            return redirect()->route('vendor.show');
        }

        Vendor::create([
            'user_id'    => $request->user()->id,
            'status'     => VendorStatusEnum::Pending->value,
            'store_name' => $request->user()->name . "'s Store",
        ]);

        
        $request->user()->assignRole(RolesEnum::Vendor->value);

        return back()->with('success', 'Your vendor account has been created!');
    }



    public function show(Vendor $vendor)
    {
        if ($vendor->status !== 'approved') {
            return inertia('Vendor/Show', [
                'vendor' => $vendor,
                'products' => [
                    'data' => [],
                    'current_page' => 1,
                    'last_page' => 1,
                    'next_page_url' => null,
                    'prev_page_url' => null,
                ],
            ]);
        }

        $products = Product::where('created_by', $vendor->user_id)
            ->published()
            ->with(['media', 'user', 'departement'])
            ->paginate(12);

        return inertia('Vendor/Show', [
            'vendor' => array_merge($vendor->toArray(), [
                'cover_image' => $vendor->getFirstMediaUrl('cover_image'),
            ]),
            'products' => [
                'data'          => ProductResource::collection($products->items())->resolve(),
                'current_page'  => $products->currentPage(),
                'last_page'     => $products->lastPage(),
                'next_page_url' => $products->nextPageUrl(),
                'prev_page_url' => $products->previousPageUrl(),
            ],
        ]);
    }
    public function update(Request $request)
    {
        $request->validate([
            'store_name'    => ['required', 'string', 'max:255'],
            'store_address' => ['nullable', 'string', 'max:255'],
            'cover_image'   => ['nullable', 'image', 'max:2048'],
        ]);

        $vendor = $request->user()->vendor;

        $vendor->update([
            'store_name'    => $request->store_name,
            'store_address' => $request->store_address,
        ]);

        if ($request->hasFile('cover_image')) {
            $vendor->addMediaFromRequest('cover_image')
                ->toMediaCollection('cover_image');
        }

        return back()->with('success', 'Store information updated!');
    }
}