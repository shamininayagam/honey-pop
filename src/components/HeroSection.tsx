import { HONEY_IMAGES } from '../data/honeypopData';

interface HeroSectionProps {
  onQuickAdd: (productId: string) => void;
}

export function HeroSection({ onQuickAdd }: HeroSectionProps) {
  return (
    <section className="bg-honeycomb border-b-2 border-dark-brown py-section">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-cobalt-blue text-light-on-tertiary border-2 border-dark-brown honey-shadow-sm font-mono text-label-md uppercase whitespace-nowrap">
              BATCH #HP-042 · WILDFLOWER
            </span>
            <span className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-coral-pink text-dark-brown border-2 border-dark-brown font-mono text-label-md uppercase whitespace-nowrap">
              ZERO FAKE SYRUP
            </span>
          </div>

          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-dark-brown text-balance">
            Liquid Gold,
            <br />
            <span className="text-cobalt-blue">Pure Joy.</span>
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            Playful, unfiltered, cold-extracted honey harvested from urban rooftop meadows and fearless botanicals. Bottled for morning matcha, spicy sourdough, and sweet everyday rituals.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href="#pantry"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-honey-gold text-dark-brown border-2 border-dark-brown honey-shadow hover:-translate-y-0.5 transition-transform duration-state-change ease-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-blue"
            >
              <span className="font-body text-label-lg">Shop the Pantry</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </a>

            <a
              href="#story"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-cobalt-blue text-light-on-tertiary border-2 border-dark-brown honey-shadow hover:-translate-y-0.5 transition-transform duration-state-change ease-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey-gold"
            >
              <span className="font-body text-label-lg">Our HoneyHive Story</span>
            </a>
          </div>

          {/* Key Stats */}
          <div className="grid grid-cols-3 gap-gutter-md pt-gutter-md border-t-2 border-dark-brown">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-brown tabular-nums">
                100%
              </span>
              <span className="font-mono text-mono-sm uppercase text-light-on-surface-variant">
                RAW NECTAR
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-cobalt-blue tabular-nums">
                42+
              </span>
              <span className="font-mono text-mono-sm uppercase text-light-on-surface-variant">
                ROOFTOP HIVES
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-brown tabular-nums">
                5%
              </span>
              <span className="font-mono text-mono-sm uppercase text-light-on-surface-variant">
                FOR BEES
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Arch-Framed Honey Showcase */}
        <div className="lg:col-span-6">
          <div className="relative p-gutter-md rounded-xl bg-warm-yellow border-2 border-dark-brown honey-shadow-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest border-2 border-dark-brown font-mono text-label-md uppercase whitespace-nowrap">
                GOLDEN FIZZ · 340G
              </span>
              <svg width="72" height="28" viewBox="0 0 72 28" fill="none" aria-hidden="true">
                <path
                  d="M4 20C16 8 28 24 44 12"
                  stroke="#2A1810"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                />
                <ellipse cx="56" cy="12" rx="8" ry="6" fill="#F5B700" stroke="#2A1810" strokeWidth="2" />
                <path d="M53 7C51 3 56 2 57 6" fill="#FFFFFF" stroke="#2A1810" strokeWidth="1.5" />
                <path d="M58 7C60 3 64 4 62 7" fill="#FFFFFF" stroke="#2A1810" strokeWidth="1.5" />
                <path d="M56 7V17" stroke="#2A1810" strokeWidth="2" />
              </svg>
            </div>

            <div className="relative overflow-hidden rounded-t-xl rounded-b-md border-2 border-dark-brown aspect-[4/3] bg-warm-yellow">
              <img
                src={HONEY_IMAGES.heroShowcase}
                alt="Golden raw honey jar with a wooden honey dipper and white flowers"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <svg
                className="absolute top-0 left-0 w-full h-7 pointer-events-none"
                viewBox="0 0 400 28"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0,0 L400,0 L400,8 C365,22 330,6 295,16 C260,26 225,8 190,18 C155,28 115,8 75,18 C40,26 15,10 0,14 Z"
                  fill="#F5B700"
                  stroke="#2A1810"
                  strokeWidth="2"
                />
              </svg>
            </div>

            <div className="flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-title-lg text-dark-brown">
                  Golden Fizz Raw Honey
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  CITRUS BLOSSOM · COLD-EXTRACTED
                </span>
              </div>
              <div className="flex items-center gap-gutter-sm shrink-0">
                <span className="font-mono text-title-lg text-dark-brown tabular-nums">
                  ₹1,799
                </span>
                <button
                  type="button"
                  onClick={() => onQuickAdd('golden-fizz')}
                  aria-label="Quick add Golden Fizz Raw Honey"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-coral-pink text-dark-brown border-2 border-dark-brown honey-shadow-sm hover:-translate-y-0.5 transition-transform duration-state-change ease-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-blue"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    add
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
