import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  AlertCircle,
  Loader2,
  MessageCircle,
  PartyPopper,
  ShoppingBag,
  X,
} from 'lucide-react';
import { formatNaira } from '@/data/bakery';
import type { Product } from '@/data/bakery';
import { useCart } from '@/context/CartContext';
import { supabase } from '@/lib/supabase';

interface CheckoutModalProps {
  open: boolean;
  onClose: () => void;
}

interface CheckoutFormValues {
  fullName: string;
  phone: string;
  deliveryAddress: string;
}

type FormErrors = Partial<Record<keyof CheckoutFormValues, string>>;

interface PlacedOrder {
  reference: string;
  items: Array<{ product: Product; quantity: number }>;
  total: number;
}

function generateOrderReference(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i += 1) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `SC-${code}`;
}

function validate(values: CheckoutFormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  const digits = values.phone.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) {
    errors.phone = 'Please enter a valid phone number (7–15 digits).';
  }
  if (values.deliveryAddress.trim().length < 8) {
    errors.deliveryAddress = 'Please enter a complete delivery address.';
  }
  return errors;
}

export function CheckoutModal({ open, onClose }: CheckoutModalProps) {
  const { detailedItems, subtotal, clearCart } = useCart();
  const [values, setValues] = useState<CheckoutFormValues>({
    fullName: '',
    phone: '',
    deliveryAddress: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null);

  if (!open) return null;

  const setField = (field: keyof CheckoutFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const buildWhatsAppUrl = (order: PlacedOrder) => {
    const lines = [
      `Hello Sweet Crumbs Bakery! I would like to confirm my order ${order.reference}:`,
      '',
      ...order.items.map(
        ({ product, quantity }) =>
          `• ${product.name} x${quantity} — ${formatNaira(product.price * quantity)}`
      ),
      '',
      `Total: ${formatNaira(order.total)}`,
      '',
      `Name: ${values.fullName.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Delivery address: ${values.deliveryAddress.trim()}`,
    ];
    return `https://wa.me/2348000000000?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handlePlaceOrder = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    const items = detailedItems.map(({ product, quantity }) => ({
      product_id: product.id,
      name: product.name,
      unit_price: product.price,
      quantity,
    }));

    let lastError: string | null = null;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const orderReference = generateOrderReference();
      const { error } = await supabase.from('checkout_orders').insert({
        order_reference: orderReference,
        customer_name: values.fullName.trim(),
        phone: values.phone.trim(),
        delivery_address: values.deliveryAddress.trim(),
        items,
        total_amount: subtotal,
      });
      if (!error) {
        setPlacedOrder({
          reference: orderReference,
          items: detailedItems.map(({ product, quantity }) => ({ product, quantity })),
          total: subtotal,
        });
        clearCart();
        setSubmitting(false);
        return;
      }
      lastError = error.message;
      // Retry: a duplicate reference collision resolves itself on the next try.
      if (!error.message.includes('duplicate key')) break;
    }

    setSubmitError(
      lastError
        ? 'Sorry, your order could not be saved right now. Please try again or order via WhatsApp.'
        : 'Sorry, your order could not be saved right now. Please try again or order via WhatsApp.'
    );
    setSubmitting(false);
  };

  const handleClose = () => {
    if (submitting) return;
    onClose();
    if (placedOrder) {
      setPlacedOrder(null);
      setValues({ fullName: '', phone: '', deliveryAddress: '' });
      setErrors({});
      setSubmitError(null);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-heading"
      className="fixed inset-0 z-[60] overflow-y-auto bg-cocoa-900/70 p-4 backdrop-blur-sm sm:p-6"
      onClick={handleClose}
    >
      <div
        className="mx-auto my-8 w-full max-w-3xl overflow-hidden rounded-3xl bg-cream-50 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {placedOrder ? (
          <div className="p-8 text-center sm:p-12">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <PartyPopper className="h-8 w-8" aria-hidden="true" />
            </span>
            <h2
              id="checkout-heading"
              className="mt-6 font-display text-2xl font-bold text-cocoa-900 sm:text-3xl"
            >
              Order received!
            </h2>
            <p className="mt-3 leading-relaxed text-cocoa-500">
              Thank you, {values.fullName.trim() || 'friend'}! Your order has
              been recorded. This is a demonstration checkout — no payment has
              been taken.
            </p>
            <p className="mt-6 inline-block rounded-2xl bg-cream-200 px-6 py-4">
              <span className="block text-xs font-bold uppercase tracking-widest text-cocoa-400">
                Order reference
              </span>
              <span className="block font-display text-2xl font-bold text-caramel-600">
                {placedOrder.reference}
              </span>
            </p>
            <dl className="mx-auto mt-6 max-w-sm space-y-2 text-left text-sm">
              {placedOrder.items.map(({ product, quantity }) => (
                <div key={product.id} className="flex items-center justify-between gap-4">
                  <dt className="text-cocoa-500">
                    {product.name} × {quantity}
                  </dt>
                  <dd className="font-bold text-cocoa-900">
                    {formatNaira(product.price * quantity)}
                  </dd>
                </div>
              ))}
              <div className="flex items-center justify-between border-t border-dashed border-cream-300 pt-3 text-base">
                <dt className="font-display font-bold text-cocoa-900">Total</dt>
                <dd className="font-display text-xl font-bold text-caramel-600">
                  {formatNaira(placedOrder.total)}
                </dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={buildWhatsAppUrl(placedOrder)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary !bg-emerald-600 shadow-emerald-700/25 hover:!bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Send Order to WhatsApp
              </a>
              <button type="button" onClick={handleClose} className="btn-secondary">
                Continue Shopping
              </button>
            </div>
            <p className="mt-6 text-xs leading-relaxed text-cocoa-400">
              Save your order reference — quote it when we contact you to
              arrange delivery.
            </p>
          </div>
        ) : detailedItems.length === 0 ? (
          <div className="p-8 text-center sm:p-12">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cream-200 text-caramel-500">
              <ShoppingBag className="h-8 w-8" aria-hidden="true" />
            </span>
            <h2 id="checkout-heading" className="mt-6 font-display text-2xl font-bold text-cocoa-900">
              Your cart is empty
            </h2>
            <p className="mt-3 text-cocoa-500">
              Add a few delicious treats to your cart before checking out.
            </p>
            <button type="button" onClick={handleClose} className="btn-primary mt-8">
              Browse the Menu
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-5">
            <div className="bg-cream-100 p-7 md:col-span-2 sm:p-8">
              <h2
                id="checkout-heading"
                className="flex items-center gap-2.5 font-display text-xl font-bold text-cocoa-900"
              >
                <ShoppingBag className="h-5 w-5 text-caramel-600" aria-hidden="true" />
                Your Order
              </h2>
              <ul className="mt-5 space-y-3">
                {detailedItems.map(({ product, quantity }) => (
                  <li key={product.id} className="flex items-center gap-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      width="56"
                      height="56"
                      loading="lazy"
                      className="h-14 w-14 shrink-0 rounded-xl object-cover ring-1 ring-cream-300"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-cocoa-900">{product.name}</p>
                      <p className="text-xs font-semibold text-cocoa-400">
                        {formatNaira(product.price)} × {quantity}
                      </p>
                    </div>
                    <p className="whitespace-nowrap text-sm font-extrabold text-cocoa-900">
                      {formatNaira(product.price * quantity)}
                    </p>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center justify-between border-t border-dashed border-cream-300 pt-4">
                <p className="font-display font-bold text-cocoa-900">Total</p>
                <p className="font-display text-xl font-bold text-caramel-600">
                  {formatNaira(subtotal)}
                </p>
              </div>
              <p className="mt-5 text-xs leading-relaxed text-cocoa-400">
                Demonstration checkout — no payment is requested. We will
                contact you to confirm delivery.
              </p>
            </div>

            <form onSubmit={handlePlaceOrder} noValidate className="p-7 md:col-span-3 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <h2 className="font-display text-xl font-bold text-cocoa-900">Delivery details</h2>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close checkout"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-cocoa-400 transition-colors hover:bg-cream-200 hover:text-cocoa-900"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label htmlFor="checkout-name" className="mb-1.5 block text-sm font-bold text-cocoa-800">
                    Full name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    autoComplete="name"
                    maxLength={120}
                    value={values.fullName}
                    onChange={(event) => setField('fullName', event.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'checkout-name-error' : undefined}
                    placeholder="e.g. Adaeze Okonkwo"
                    className={`w-full rounded-xl border bg-cream-50 px-4 py-3 text-sm text-cocoa-900 placeholder:text-cocoa-300 transition-colors focus:outline-none focus:ring-2 ${
                      errors.fullName
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-500/25'
                        : 'border-cream-300 focus:border-caramel-500 focus:ring-caramel-500/30'
                    }`}
                  />
                  {errors.fullName && (
                    <p id="checkout-name-error" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-red-700">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="checkout-phone" className="mb-1.5 block text-sm font-bold text-cocoa-800">
                    Phone number
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={20}
                    value={values.phone}
                    onChange={(event) => setField('phone', event.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'checkout-phone-error' : undefined}
                    placeholder="e.g. 0803 123 4567"
                    className={`w-full rounded-xl border bg-cream-50 px-4 py-3 text-sm text-cocoa-900 placeholder:text-cocoa-300 transition-colors focus:outline-none focus:ring-2 ${
                      errors.phone
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-500/25'
                        : 'border-cream-300 focus:border-caramel-500 focus:ring-caramel-500/30'
                    }`}
                  />
                  {errors.phone && (
                    <p id="checkout-phone-error" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-red-700">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-address"
                    className="mb-1.5 block text-sm font-bold text-cocoa-800"
                  >
                    Delivery address
                  </label>
                  <textarea
                    id="checkout-address"
                    rows={3}
                    maxLength={400}
                    value={values.deliveryAddress}
                    onChange={(event) => setField('deliveryAddress', event.target.value)}
                    aria-invalid={Boolean(errors.deliveryAddress)}
                    aria-describedby={errors.deliveryAddress ? 'checkout-address-error' : undefined}
                    placeholder="House number, street, area, city"
                    className={`w-full resize-none rounded-xl border bg-cream-50 px-4 py-3 text-sm text-cocoa-900 placeholder:text-cocoa-300 transition-colors focus:outline-none focus:ring-2 ${
                      errors.deliveryAddress
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-500/25'
                        : 'border-cream-300 focus:border-caramel-500 focus:ring-caramel-500/30'
                    }`}
                  />
                  {errors.deliveryAddress && (
                    <p id="checkout-address-error" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-red-700">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.deliveryAddress}
                    </p>
                  )}
                </div>
              </div>

              <div aria-live="polite" className="min-h-6 mt-4">
                {submitError && (
                  <p role="alert" className="flex items-start gap-2 text-sm font-bold text-red-700">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    {submitError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary mt-2 w-full disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Placing Order...
                  </>
                ) : (
                  <>
                    Place Order — {formatNaira(subtotal)}
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
