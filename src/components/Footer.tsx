import { Croissant, Facebook, Instagram, Twitter } from 'lucide-react';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="bg-cocoa-900 text-cream-200">
      <div className="mx-auto max-w-7xl-2 px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <a href="#home" className="flex items-center gap-2.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-caramel-500 text-cream-50">
                <Croissant className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="leading-tight">
                <span className="block font-display text-lg font-bold tracking-tight text-cream-50">
                  Sweet Crumbs
                </span>
                <span className="block text-[0.65rem] font-bold uppercase tracking-[0.3em] text-caramel-300">
                  Bakery
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream-200/70">
              Fresh cakes, pastries and sweet treats, baked with love every
              day. Visit us for a little something delicious.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { icon: Instagram, label: 'Sweet Crumbs Bakery on Instagram' },
                { icon: Facebook, label: 'Sweet Crumbs Bakery on Facebook' },
                { icon: Twitter, label: 'Sweet Crumbs Bakery on Twitter' },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#home"
                  aria-label={social.label}
                  title="Sample link — replace with your social media page"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-cocoa-700 text-cream-200 transition-all duration-200 hover:-translate-y-0.5 hover:bg-caramel-500 hover:text-white"
                >
                  <social.icon className="h-4.5 w-4.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="font-display text-base font-bold text-cream-50">Quick Links</h2>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-semibold text-cream-200/70 transition-colors duration-200 hover:text-caramel-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-base font-bold text-cream-50">Visit Us</h2>
            <address className="mt-5 space-y-3 text-sm not-italic leading-relaxed text-cream-200/70">
              <p>12 Sample Street, Ikeja, Lagos (replace with your address)</p>
              <p>
                <a href="tel:+2348000000000" className="transition-colors hover:text-caramel-300">
                  +234 800 000 0000
                </a>{' '}
                (sample number)
              </p>
              <p>
                <a
                  href="mailto:hello@sweetcrumbs.example.com"
                  className="transition-colors hover:text-caramel-300"
                >
                  hello@sweetcrumbs.example.com
                </a>
              </p>
              <p>Mon–Sat, 8:00 AM – 7:00 PM</p>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-cocoa-700 pt-8 text-xs font-semibold text-cream-200/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Sweet Crumbs Bakery. All rights reserved.</p>
          <p>
            Made with love in Lagos — a portfolio project with sample contact details.
          </p>
        </div>
      </div>
    </footer>
  );
}
