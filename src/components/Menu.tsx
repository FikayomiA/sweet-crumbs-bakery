import { useState } from 'react';
import { Check, Plus, ShoppingBag } from 'lucide-react';
import { PRODUCTS, formatNaira } from '@/data/bakery';
import type { Product } from '@/data/bakery';
import { useCart } from '@/context/CartContext';
import { useReveal } from '@/hooks/useReveal';

function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product.id);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-md shadow-cocoa-900/5 ring-1 ring-cream-300 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-cocoa-900/10">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          width="760"
          height="560"
          loading="lazy"
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-cocoa-700/90 px-3 py-1.5 text-xs font-bold text-cream-100 backdrop-blur">
            {product.badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-bold text-cocoa-900">{product.name}</h3>
          <p className="whitespace-nowrap font-display text-lg font-bold text-caramel-600">
            {formatNaira(product.price)}
          </p>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-cocoa-500">{product.description}</p>
        <button
          type="button"
          onClick={handleAdd}
          aria-label={`Add ${product.name} to cart`}
          className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel-500 ${
            justAdded
              ? 'bg-emerald-600 text-white'
              : 'bg-caramel-500 text-white shadow-md shadow-caramel-600/25 hover:bg-caramel-600'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              Added to cart
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add to Cart
            </>
          )}
        </button>
      </div>
    </article>
  );
}

export function Menu() {
  const { ref, visible } = useReveal();

  return (
    <section id="menu" className="scroll-mt-24 bg-cream-100 py-20 lg:py-28">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl-2 px-4 sm:px-6 lg:px-8 transition-all duration-700 ease-out ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-4 inline-flex items-center gap-2">
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            Our Menu
          </p>
          <h2 className="section-title">Fresh from our oven today.</h2>
          <p className="mt-4 leading-relaxed text-cocoa-500">
            Cakes, pastries and sweet treats, all made in-house. Add your
            favourites to the cart and we will have them ready for you.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
