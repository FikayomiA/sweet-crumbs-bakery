import { ArrowRight, Sparkles } from 'lucide-react';
import { HERO_IMAGE } from '@/data/bakery';

interface HeroProps {
  onOpenCart: () => void;
}

export function Hero({ onOpenCart }: HeroProps) {
  return (
    <section id="home" className="relative overflow-hidden bg-cream-100 pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-caramel-200/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-caramel-100/70 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-7xl-2 items-center gap-12 px-4 pb-20 pt-12 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:pb-28 lg:pt-16">
        <div className="animate-fade-up">
          <p className="eyebrow mb-5 inline-flex items-center gap-2 rounded-full bg-cream-50 px-4 py-2 shadow-sm ring-1 ring-cream-300">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Baked fresh every morning
          </p>
          <h1 className="font-display text-4xl font-bold leading-[1.15] tracking-tight text-cocoa-900 sm:text-5xl lg:text-6xl">
            Life Is Sweeter With{' '}
            <span className="relative inline-block text-caramel-600">
              Fresh Bakes.
              <svg
                aria-hidden="true"
                viewBox="0 0 220 12"
                className="absolute -bottom-2 left-0 w-full text-caramel-300"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 9C60 3 160 3 218 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-cocoa-500">
            Delicious cakes, pastries and sweet treats, freshly made with love.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#menu" className="btn-primary">
              Explore Our Menu
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button type="button" onClick={onOpenCart} className="btn-secondary">
              Order Now
            </button>
          </div>
          <dl className="mt-12 flex gap-10 border-t border-cream-300 pt-8">
            {[
              ['10+', 'Years baking'],
              ['50+', 'Daily treats'],
              ['4.9★', 'Customer rating'],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="font-display text-2xl font-bold text-cocoa-900">{value}</dd>
                <dd className="text-sm font-semibold text-cocoa-400">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative animate-fade-up [animation-delay:150ms]">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2.5rem] bg-caramel-300/40"
          />
          <img
            src={HERO_IMAGE}
            alt="Assortment of croissants, pastries and cakes in the Sweet Crumbs bakery display case"
            width="1600"
            height="946"
            fetchPriority="high"
            className="relative aspect-[4/3] w-full rounded-[2.5rem] object-cover shadow-2xl shadow-cocoa-900/20 lg:aspect-[5/4]"
          />
          <div className="absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl bg-cream-50 px-5 py-4 shadow-xl shadow-cocoa-900/10 sm:left-10">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-caramel-100 text-caramel-600">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-extrabold text-cocoa-900">Made with love</p>
              <p className="text-xs font-semibold text-cocoa-400">Real butter, real ingredients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
