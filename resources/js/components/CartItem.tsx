import { Link, router } from '@inertiajs/react';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Option {
  id: number;
  name: string;
  type: string;
  type_id: number;
}

interface CartItemType {
  product_id: number;
  title: string;
  image: string;
  slug: string;
  price: number;
  quantity: number;
  options: Option[];
}

// helpers
function productRoute(slug: string, options: Option[]): string {
  const params = new URLSearchParams();
  options.forEach(option => {
    params.set(`options[${option.type_id}]`, String(option.id));
  });
  const query = params.toString();
  return route('products.show', slug) + (query ? `?${query}` : '');
}

export default function CartItem({ item }: { item: CartItemType }) {

  const updateQuantity = (quantity: number) => {
    router.put(route('cart.update', item.product_id), {
      quantity,
      option_ids: item.options.map(o => o.id),
    }, {
      preserveScroll: true,
    });
  };

  const removeItem = () => {
    router.delete(route('cart.destroy', item.product_id), {
      data: {
        option_ids: item.options.map(o => o.id),
      },
      preserveScroll: true,
    });
  };

  return (
    <div className="flex gap-4 py-4 border-b border-border/50 last:border-0">

      {/* Image */}
      <div className="w-24 h-24 rounded-xl overflow-hidden bg-muted flex-shrink-0">
        {item.image ? (
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-muted" />
        )}
      </div>

      {/* Details */}
      <div className="flex flex-col gap-1 flex-1">

        {/* Title */}
        <Link
          href={productRoute(item.slug, item.options)}
          className="font-semibold text-foreground hover:text-primary transition-colors line-clamp-1"
        >
          {item.title}
        </Link>

        {/* Options */}
        {item.options.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {item.options.map(option => (
              <span
                key={option.id}
                className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full"
              >
                {option.type}: {option.name}
              </span>
            ))}
          </div>
        )}

        {/* Price */}
        <span className="text-sm font-bold text-foreground">
          ${Number(item.price).toFixed(2)}
        </span>

        {/* Quantity + Remove */}
        <div className="flex items-center gap-3 mt-auto">
          <select
            value={item.quantity}
            onChange={e => updateQuantity(parseInt(e.target.value))}
            className="border border-border rounded-lg px-2 py-1 text-sm bg-background"
          >
            {Array.from({ length: 10 }, (_, i) => i + 1).map(qty => (
              <option key={qty} value={qty}>{qty}</option>
            ))}
          </select>

          <Button
            variant="ghost"
            size="sm"
            onClick={removeItem}
            className="text-destructive hover:text-destructive hover:bg-destructive/10 gap-1"
          >
            <Trash2 className="w-4 h-4" />
            Remove
          </Button>
        </div>
      </div>

      {/* Total */}
      <div className="text-right flex-shrink-0">
        <span className="font-bold text-foreground">
          ${Number(item.price * item.quantity).toFixed(2)}
        </span>
      </div>
    </div>
  );
}