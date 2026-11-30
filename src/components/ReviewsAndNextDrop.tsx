import { type FormEvent, useEffect, useState } from 'react';
import { CUSTOMER_REVIEWS } from '../data/honeypopData';

const INITIAL_COUNTDOWN_SECONDS = 4 * 86400 + 11 * 3600 + 38 * 60 + 45;

export function ReviewsAndNextDrop() {
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_COUNTDOWN_SECONDS);
  const [email, setEmail] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem('honeypop_vip_email');
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubscribedEmail(trimmed);
    setEmail('');
    try {
      localStorage.setItem('honeypop_vip_email', trimmed);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <>
      {/* 7. Customer Reviews: Three Review Cards */}
      <section id="reviews" className="bg-light-surface border-b-2 border-dark-brown py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <span className="inline-flex w-fit px-gutter-md py-gutter-xs rounded-full bg-cobalt-blue text-light-on-tertiary border-2 border-dark-brown font-mono text-label-md uppercase">
              HIVE LOVE
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-dark-brown text-balance">
              Sweet Words From the Hive
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {CUSTOMER_REVIEWS.map((review) => (
              <article
                key={review.author}
                className={`h-full p-gutter-lg rounded-lg ${review.cardBg} border-2 border-dark-brown honey-shadow flex flex-col justify-between gap-gutter-md`}
              >
                <div className="flex flex-col gap-gutter-sm">
                  <span
                    className={`inline-block w-fit px-gutter-sm py-gutter-xs rounded-full font-mono text-mono-sm ${review.starsBg}`}
                  >
                    ★★★★★
                  </span>
                  <p className="font-body text-body-md text-dark-brown text-pretty">
                    {review.quote}
                  </p>
                </div>
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  {review.author}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Next Drop Signup: Countdown Timer & Email Field */}
      <section
        id="next-drop"
        className="bg-light-surface-container-high border-b-2 border-dark-brown py-section-lg"
      >
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
          <div className="p-gutter-xl rounded-xl bg-dark-brown text-warm-cream border-2 border-dark-brown honey-shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <span className="inline-flex w-fit px-gutter-md py-gutter-xs rounded-full bg-coral-pink text-dark-brown font-mono text-label-md uppercase">
                NEXT HARVEST DROP · WINTER CITRUS
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-warm-cream text-balance">
                Get First Dibs on New Drops
              </h2>
              <p className="font-body text-body-md text-warm-yellow max-w-prose text-pretty">
                Join the VIP Hive Club for early access before jars sell out and unlock{' '}
                <span className="font-mono text-honey-gold">HIVE15</span> for 15% off your first
                HoneyPop order.
              </p>

              {/* Countdown Timer */}
              <div
                className="grid grid-cols-4 gap-gutter-sm pt-gutter-xs"
                aria-label="Countdown to next drop"
              >
                <div className="p-gutter-sm rounded-md bg-dark-surface-container-low border-2 border-warm-cream flex flex-col items-center">
                  <span className="font-mono text-headline-md text-honey-gold tabular-nums">
                    {String(days).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-mono-sm uppercase text-warm-yellow">DAYS</span>
                </div>
                <div className="p-gutter-sm rounded-md bg-dark-surface-container-low border-2 border-warm-cream flex flex-col items-center">
                  <span className="font-mono text-headline-md text-honey-gold tabular-nums">
                    {String(hours).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-mono-sm uppercase text-warm-yellow">HRS</span>
                </div>
                <div className="p-gutter-sm rounded-md bg-dark-surface-container-low border-2 border-warm-cream flex flex-col items-center">
                  <span className="font-mono text-headline-md text-honey-gold tabular-nums">
                    {String(mins).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-mono-sm uppercase text-warm-yellow">MIN</span>
                </div>
                <div className="p-gutter-sm rounded-md bg-dark-surface-container-low border-2 border-warm-cream flex flex-col items-center">
                  <span className="font-mono text-headline-md text-honey-gold tabular-nums">
                    {String(secs).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-mono-sm uppercase text-warm-yellow">SEC</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-gutter-sm">
                <input
                  id="newsletter-email"
                  aria-label="Email address for Next Drop signup"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="flex-1 min-w-0 px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-lowest text-dark-brown border-2 border-warm-cream font-body text-body-md focus:outline-none focus:ring-2 focus:ring-honey-gold"
                />
                <button
                  type="submit"
                  className="px-gutter-lg py-gutter-sm rounded-full bg-honey-gold text-dark-brown border-2 border-warm-cream font-body text-label-lg hover:opacity-90 transition-opacity duration-state-change ease-state-change shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey-gold"
                >
                  Notify Me
                </button>
              </form>
              {subscribedEmail && (
                <p className="font-mono text-mono-sm text-honey-gold">
                  Welcome to the Hive ({subscribedEmail})! Use code HIVE15 in Your HoneyPot Bag.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 9. One Dark Brown Footer */}
      <footer className="bg-dark-brown text-warm-cream py-section">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
          <div className="md:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-headline text-headline-md text-honey-gold">HoneyPop</span>
            <p className="font-body text-body-md text-warm-yellow max-w-prose text-pretty">
              Pollinator-first natural honey crafted by the HoneyHive collective. Playful, unfiltered, and built for real bees.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <span className="font-mono text-label-md uppercase text-honey-gold">Explore</span>
            <a
              href="#story"
              className="font-body text-body-md text-warm-cream hover:text-honey-gold transition-colors duration-state-change"
            >
              Our Story
            </a>
            <a
              href="#pantry"
              className="font-body text-body-md text-warm-cream hover:text-honey-gold transition-colors duration-state-change"
            >
              The HoneyPop Pantry
            </a>
            <a
              href="#featured"
              className="font-body text-body-md text-warm-cream hover:text-honey-gold transition-colors duration-state-change"
            >
              Golden Fizz Jar
            </a>
            <a
              href="#reviews"
              className="font-body text-body-md text-warm-cream hover:text-honey-gold transition-colors duration-state-change"
            >
              Reviews
            </a>
          </div>

          <div className="md:col-span-4 flex flex-col gap-gutter-sm">
            <span className="font-mono text-label-md uppercase text-honey-gold">Sweet Perk</span>
            <p className="font-body text-body-md text-warm-yellow">
              Free shipping across India on orders over ₹2,500. Use code HIVE15 at checkout.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
