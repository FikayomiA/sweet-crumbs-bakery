import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatNaira } from '@/data/bakery';
import { useCart } from '@/context/CartContext';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export function CartDrawer({ open, onClose, onCheckout }: CartDrawerProps) {
  const { detailedItems, subtotal, totalItems, removeFromCart, setQuantity, clearCart } = useCart();

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-cocoa-900/50 backdrop-blur-sm transition-opacity duration-300 ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-cream-50 shadow-2xl transition-transform duration-300 ease-in-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <header className="flex items-center justify-between border-b border-cream-300 px-6 py-5">
          <h2 className="flex items-center gap-2.5 font-display text-xl font-bold text-cocoa-900">
            <ShoppingBag className="h-5 w-5 text-caramel-600" aria-hidden="true" />
            Your Cart
            {totalItems > 0 && (
              <span className="rounded-full bg-caramel-100 px-2.5 py-0.5 text-xs font-extrabold text-caramel-600">
                {totalItems} item{totalItems === 1 ? '' : 's'}
              </span>
            )}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="flex h-10 w-10 items-center justify-center rounded-full text-cocoa-500 transition-colors hover:bg-cream-200 hover:text-cocoa-900"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {detailedItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-cream-200 text-caramel-500">
                <ShoppingBag className="h-7 w-7" aria-hidden="true" />
              </span>
              <p className="mt-5 font-display text-lg font-bold text-cocoa-900">Your cart is empty</p>
              <p className="mt-1 max-w-60 text-sm text-cocoa-400">
                Browse our menu and add something delicious.
              </p>
              <a href="#menu" onClick={onClose} className="btn-primary mt-6">
                Explore Our Menu
              </a>
            </div>
          ) : (
            <ul className="space-y-4">
              {detailedItems.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex gap-4 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-cream-300"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    width="112"
                    height="112"
                    loading="lazy"
                    className="h-20 w-20 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="truncate text-sm font-bold text-cocoa-900">{product.name}</h3>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.name} from cart`}
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-cocoa-300 transition-colors hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="text-sm font-semibold text-caramel-600">
                      {formatNaira(product.price)}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center gap-1 rounded-full bg-cream-200 p-1">
                        <button
                          type="button"
                          onClick={() => setQuantity(product.id, quantity - 1)}
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full text-cocoa-700 transition-colors hover:bg-cream-50"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span
                          className="min-w-6 text-center text-sm font-extrabold text-cocoa-900"
                          aria-live="polite"
                        >
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantity(product.id, quantity + 1)}
                          aria-label={`Increase quantity of ${product.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full text-cocoa-700 transition-colors hover:bg-cream-50"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="text-sm font-extrabold text-cocoa-900">
                        {formatNaira(product.price * quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {detailedItems.length > 0 && (
          <footer className="border-t border-cream-300 px-6 py-5">
            <dl className="space-y-2 text-sm">
              <div className="flex items-center justify-between text-cocoa-500">
                <dt>Subtotal</dt>
                <dd className="font-bold text-cocoa-900">{formatNaira(subtotal)}</dd>
              </div>
              <div className="flex items-center justify-between border-t border-dashed border-cream-300 pt-3 text-base">
                <dt className="font-display font-bold text-cocoa-900">Total</dt>
                <dd className="font-display text-xl font-bold text-caramel-600">
                  {formatNaira(subtotal)}
                </dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={onCheckout}
              className="btn-primary mt-5 w-full"
              aria-label="Checkout — enter your delivery details to place your order"
            >
              Proceed to Checkout
            </button>
            <p className="mt-3 text-center text-xs text-cocoa-400">
              No payment is taken online — we will contact you to confirm your order.
            </p>
            <button
              type="button"
              onClick={clearCart}
              className="mx-auto mt-3 block text-xs font-bold text-cocoa-400 underline-offset-2 transition-colors hover:text-red-600 hover:underline"
            >
              Clear cart
            </button>
          </footer>
        )}
      </aside>
    </>
  );
}
