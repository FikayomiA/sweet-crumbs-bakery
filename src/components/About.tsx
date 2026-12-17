import { Croissant, HeartHandshake, Leaf } from 'lucide-react';
import { ABOUT_IMAGE } from '@/data/bakery';
import { useReveal } from '@/hooks/useReveal';

const VALUES = [
  {
    icon: Croissant,
    title: 'Fresh every day',
    text: 'Everything is baked in-house each morning, so every bite is warm and at its best.',
  },
  {
    icon: Leaf,
    title: 'Quality ingredients',
    text: 'Real butter, free-range eggs and premium chocolate — no shortcuts, ever.',
  },
  {
    icon: HeartHandshake,
    title: 'Made with love',
    text: 'Every cake and pastry is finished by hand, with care you can taste.',
  },
];

export function About() {
  const { ref, visible } = useReveal();

  return (
    <section id="about" className="scroll-mt-24 bg-cream-50 py-20 lg:py-28">
      <div
        ref={ref}
        className={`mx-auto grid max-w-7xl-2 items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8 transition-all duration-700 ease-out ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="relative order-2 lg:order-1">
          <div aria-hidden="true" className="absolute inset-0 -translate-x-4 translate-y-4 rounded-[2.5rem] bg-caramel-100" />
          <img
            src={ABOUT_IMAGE}
            alt="Inside Sweet Crumbs Bakery, with shelves of fresh breads and pastries on display"
            width="900"
            height="1100"
            loading="lazy"
            className="relative aspect-[4/5] w-full rounded-[2.5rem] object-cover shadow-xl shadow-cocoa-900/15"
          />
          <div className="absolute -bottom-6 -right-2 rounded-2xl bg-cocoa-700 px-6 py-5 text-cream-50 shadow-xl sm:-right-6">
            <p className="font-display text-3xl font-bold">10+</p>
            <p className="text-xs font-bold uppercase tracking-widest text-caramel-200">
              Years of baking
            </p>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="eyebrow mb-4">About Us</p>
          <h2 className="section-title">
            A little bakery with a big love for sweet things.
          </h2>
          <p className="mt-6 leading-relaxed text-cocoa-500">
            Sweet Crumbs Bakery started with a simple idea: everyone deserves a
            treat that tastes like home. From our very first oven we have baked
            everything ourselves — cakes for celebrations, croissants for slow
            mornings, and cookies that never quite make it to the jar.
          </p>
          <p className="mt-4 leading-relaxed text-cocoa-500">
            We believe great baking comes from great ingredients and even
            greater care. That is why we bake in small batches throughout the
            day, using quality ingredients and recipes we have perfected over
            the years, so every visit ends with something delicious.
          </p>

          <ul className="mt-9 space-y-5">
            {VALUES.map((value) => (
              <li key={value.title} className="flex items-start gap-4">
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-caramel-100 text-caramel-600">
                  <value.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-bold text-cocoa-900">{value.title}</h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-cocoa-500">{value.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
