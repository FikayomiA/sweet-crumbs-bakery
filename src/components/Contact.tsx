import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Facebook,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Twitter,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useReveal } from '@/hooks/useReveal';

const CONTACT_INFO = [
  { icon: MapPin, label: 'Visit us', value: '12 Sample Street, Ikeja, Lagos (replace with your address)' },
  { icon: Phone, label: 'Call us', value: '+234 800 000 0000 (sample number)' },
  { icon: Mail, label: 'Email us', value: 'hello@sweetcrumbs.example.com' },
  { icon: Clock, label: 'Opening hours', value: 'Mon–Sat, 8:00 AM – 7:00 PM' },
];

type FormStatus =
  | { state: 'idle' }
  | { state: 'sending' }
  | { state: 'success' }
  | { state: 'error'; message: string };

export function Contact() {
  const { ref, visible } = useReveal();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<FormStatus>({ state: 'idle' });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status.state === 'sending') return;
    setStatus({ state: 'sending' });

    const { error } = await supabase.from('contact_messages').insert({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });

    if (error) {
      setStatus({
        state: 'error',
        message: 'Sorry, your message could not be sent right now. Please try again or reach us on WhatsApp.',
      });
      return;
    }

    setStatus({ state: 'success' });
    setName('');
    setEmail('');
    setMessage('');
  };

  const whatsappUrl =
    'https://wa.me/2348000000000?text=' +
    encodeURIComponent('Hello Sweet Crumbs Bakery! I would like to place an order.');

  return (
    <section id="contact" className="scroll-mt-24 bg-cream-50 py-20 lg:py-28">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl-2 px-4 sm:px-6 lg:px-8 transition-all duration-700 ease-out ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-4">Contact</p>
          <h2 className="section-title">We would love to hear from you.</h2>
          <p className="mt-4 leading-relaxed text-cocoa-500">
            Questions about an order, a custom cake or catering? Send us a
            message or reach us on WhatsApp.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-5 lg:gap-14">
          <div className="space-y-4 lg:col-span-2">
            {CONTACT_INFO.map((info) => (
              <div
                key={info.label}
                className="flex items-start gap-4 rounded-2xl bg-cream-100 p-5 ring-1 ring-cream-300"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-caramel-100 text-caramel-600">
                  <info.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-cocoa-900">{info.label}</h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-cocoa-500">{info.value}</p>
                </div>
              </div>
            ))}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full !bg-emerald-600 shadow-emerald-700/25 hover:!bg-emerald-700"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              Order on WhatsApp
            </a>

            <div>
              <h3 className="mb-3 text-sm font-extrabold text-cocoa-900">Follow us</h3>
              <div className="flex gap-3">
                {[
                  { icon: Instagram, label: 'Sweet Crumbs Bakery on Instagram' },
                  { icon: Facebook, label: 'Sweet Crumbs Bakery on Facebook' },
                  { icon: Twitter, label: 'Sweet Crumbs Bakery on Twitter' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href="#contact"
                    aria-label={social.label}
                    title="Sample link — replace with your social media page"
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-cream-200 text-cocoa-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-caramel-500 hover:text-white"
                  >
                    <social.icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                ))}
              </div>
              <p className="mt-2 text-xs italic text-cocoa-400">
                Sample links — connect them to your real social pages.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl bg-white p-7 shadow-md shadow-cocoa-900/5 ring-1 ring-cream-300 sm:p-9 lg:col-span-3"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-bold text-cocoa-800">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  maxLength={120}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Your full name"
                  autoComplete="name"
                  className="w-full rounded-xl border border-cream-300 bg-cream-50 px-4 py-3 text-sm text-cocoa-900 placeholder:text-cocoa-300 transition-colors focus:border-caramel-500 focus:outline-none focus:ring-2 focus:ring-caramel-500/30"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-bold text-cocoa-800">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  maxLength={200}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="w-full rounded-xl border border-cream-300 bg-cream-50 px-4 py-3 text-sm text-cocoa-900 placeholder:text-cocoa-300 transition-colors focus:border-caramel-500 focus:outline-none focus:ring-2 focus:ring-caramel-500/30"
                />
              </div>
            </div>
            <div className="mt-5">
              <label htmlFor="contact-message" className="mb-2 block text-sm font-bold text-cocoa-800">
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={6}
                maxLength={2000}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Tell us what you would like to order or ask..."
                className="w-full resize-none rounded-xl border border-cream-300 bg-cream-50 px-4 py-3 text-sm text-cocoa-900 placeholder:text-cocoa-300 transition-colors focus:border-caramel-500 focus:outline-none focus:ring-2 focus:ring-caramel-500/30"
              />
            </div>

            <div aria-live="polite" className="min-h-6 mt-4">
              {status.state === 'success' && (
                <p className="flex items-center gap-2 text-sm font-bold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Thank you! Your message has been received — we will get back to you soon.
                </p>
              )}
              {status.state === 'error' && (
                <p role="alert" className="flex items-start gap-2 text-sm font-bold text-red-700">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  {status.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={status.state === 'sending'}
              className="btn-primary mt-2 w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {status.state === 'sending' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send Message
                </>
              )}
            </button>
            <p className="mt-4 text-xs leading-relaxed text-cocoa-400">
              This form saves your message so the bakery can reply. No payment
              is requested and no order is placed here.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
