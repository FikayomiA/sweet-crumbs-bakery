import { Quote, Star } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const TESTIMONIALS = [
  {
    name: 'Amara O.',
    role: 'Birthday cake customer',
    quote:
      'The chocolate cake was the highlight of my daughter\'s birthday — moist, rich and gone within minutes. Sweet Crumbs is our family bakery now.',
    rating: 5,
  },
  {
    name: 'Tunde A.',
    role: 'Weekend regular',
    quote:
      'Their butter croissants are the real deal — crisp, flaky and perfectly buttery. I stop by every Saturday morning before they sell out.',
    rating: 5,
  },
  {
    name: 'Chidinma E.',
    role: 'Office order',
    quote:
      'We ordered cupcakes and cookies for a client meeting and everyone asked where they came from. Beautiful presentation and friendly service.',
    rating: 4,
  },
];

function Stars({ rating }: { rating: number }) {
  return (
    <div
      className="flex gap-1 text-caramel-500"
      role="img"
      aria-label={`Rated ${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < rating ? 'fill-current' : 'fill-cream-300 text-cream-300'}`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  const { ref, visible } = useReveal();

  return (
    <section aria-labelledby="testimonials-heading" className="bg-cream-100 py-20 lg:py-28">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl-2 px-4 sm:px-6 lg:px-8 transition-all duration-700 ease-out ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-4">Testimonials</p>
          <h2 id="testimonials-heading" className="section-title">
            Words from our customers.
          </h2>
          <p className="mt-4 text-sm font-semibold italic text-cocoa-400">
            Sample reviews shown for demonstration purposes only.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="relative flex flex-col rounded-3xl bg-white p-8 shadow-md shadow-cocoa-900/5 ring-1 ring-cream-300 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <Quote
                aria-hidden="true"
                className="absolute right-7 top-7 h-8 w-8 text-caramel-200"
              />
              <Stars rating={testimonial.rating} />
              <blockquote className="mt-4 flex-1 leading-relaxed text-cocoa-600">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-cream-200 pt-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-caramel-100 font-display text-lg font-bold text-caramel-600">
                  {testimonial.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-extrabold text-cocoa-900">{testimonial.name}</p>
                  <p className="text-xs font-semibold text-cocoa-400">{testimonial.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
