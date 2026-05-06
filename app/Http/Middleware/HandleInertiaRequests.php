<?php

namespace App\Http\Middleware;

use App\Models\Category;
use App\Models\Departement;
use App\Services\CartService;
use Illuminate\Foundation\Inspiring;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        [$message, $author] = str(Inspiring::quotes()->random())->explode('-');
        $cartService = app(CartService::class);

        return array_merge(parent::share($request), [
            ...parent::share($request),
            'name' => config('app.name'),
            'quote' => ['message' => trim($message), 'author' => trim($author)],
            'auth' => [
            'user' => $request->user()
                ? [
                    'id' => $request->user()->id,
                    'name' => $request->user()->name,
                    'email' => $request->user()->email,
                    'role' => $request->user()->role, 
                    'vendor' => $request->user()->vendor,
                ]
                : null,
           ],
            'cartTotalQuantity' => $cartService->getTotalQuantity(),
            'flash' => [
                'success' => $request->session()->get('success'),
                'error'   => $request->session()->get('error'),
            ],
            'departments' => fn () => Departement::with('categories')->get()->map(fn($dept) => [
                'id'         => $dept->id,
                'name'       => $dept->name,
                'categories' => $dept->categories->map(fn($cat) => [
                    'id'              => $cat->id,
                    'name'            => $cat->name,
                    'departement_id'  => $cat->departement_id,
                ]),
                // 'categories' => $dept->categories->map(fn($cat) => [
                //     'id'   => $cat->id,
                //     'name' => $cat->name,
                // ]),
            ]),
        ]);
    }
}
