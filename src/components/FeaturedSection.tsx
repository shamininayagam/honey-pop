import { useState } from 'react';
import {
  FEATURED_GALLERY,
  FEATURED_PACKS,
  formatINR,
  HONEY_IMAGES,
  PAIR_IT_WITH,
} from '../data/honeypopData';

interface FeaturedSectionProps {
  onAddFeatured: (pack: string, price: number) => void;
  onQuickAdd: (productId: string) => void;
}

export function FeaturedSection({ onAddFeatured, onQuickAdd }: FeaturedSectionProps) {
  const [selectedThumbIndex, setSelectedThumbIndex] = useState(0);
  const [selectedPackIndex, setSelectedPackIndex] = useState(0);

  const activeImage = FEATURED_GALLERY[selectedThumbIndex] ?? FEATURED_GALLERY[0];
  const activePack = FEATURED_PACKS[selectedPackIndex] ?? FEATURED_PACKS[0];

  return (
    <section id="featured" className="bg-warm-yellow border-b-2 border-dark-brown py-section-lg">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Gallery */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div className="p-gutter-md rounded-xl bg-light-surface-container-lowest border-2 border-dark-brown honey-shadow-lg">
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover rounded-lg border-2 border-dark-brown"
              />
            </div>

            <div className="grid grid-cols-3 gap-gutter-md">
              {FEATURED_GALLERY.map((thumb, idx) => {
                const isActive = idx === selectedThumbIndex;
                return (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => setSelectedThumbIndex(idx)}
                    aria-label={`View ${thumb.alt}`}
                    aria-pressed={isActive}
                    className={`p-gutter-xs rounded-md border-2 border-dark-brown honey-shadow-sm transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-blue ${
                      isActive ? 'bg-honey-gold' : 'bg-light-surface-container-lowest hover:bg-warm-yellow'
                    }`}
                  >
                    <img
                      src={thumb.src}
                      alt={thumb.alt}
                      referrerPolicy="no-referrer"
                      className="w-full aspect-[4/3] object-cover rounded"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Info & Purchase */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="px-gutter-md py-gutter-xs rounded-full bg-honey-gold border-2 border-dark-brown font-mono text-label-md uppercase whitespace-nowrap">
                FEATURED JAR · BESTSELLER
              </span>
              <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest border-2 border-dark-brown font-mono text-label-md uppercase tabular-nums whitespace-nowrap">
                ★ 4.9 (1,420 REVIEWS)
              </span>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm uppercase text-cobalt-blue">
                RAW WILDFLOWER · BATCH #HP-042
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-dark-brown">
                Golden Fizz Raw Honey
              </h2>
              <span className="font-mono text-headline-lg text-dark-brown tabular-nums pt-gutter-xs">
                {formatINR(activePack.price)}
              </span>
            </div>

            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Cold-extracted from sun-drenched urban wildflower rooftops. Bright citrus blossom notes, velvety golden body, and natural unfiltered pollen crystals that melt on warm toast or iced matcha.
            </p>

            {/* Size Options */}
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-mono text-label-md uppercase text-dark-brown">SELECT SIZE</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
                {FEATURED_PACKS.map((pack, idx) => {
                  const isActive = idx === selectedPackIndex;
                  return (
                    <button
                      key={pack.pack}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedPackIndex(idx)}
                      className={`p-gutter-sm rounded-md border-2 border-dark-brown font-mono text-label-md text-dark-brown transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-blue ${
                        isActive ? 'bg-honey-gold' : 'bg-light-surface-container-lowest hover:bg-light-surface'
                      }`}
                    >
                      {pack.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Add to Bag CTA */}
            <div className="flex items-center gap-gutter-md">
              <button
                type="button"
                onClick={() => onAddFeatured(activePack.pack, activePack.price)}
                className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-honey-gold text-dark-brown border-2 border-dark-brown honey-shadow hover:-translate-y-0.5 transition-transform duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-blue"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  shopping_bag
                </span>
                <span className="font-body text-label-lg">Add to Bag</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-md border-t-2 border-dark-brown">
              <div className="p-gutter-md rounded-lg bg-light-surface-container-lowest border-2 border-dark-brown">
                <span className="font-mono text-label-md uppercase text-cobalt-blue">
                  TASTING NOTES
                </span>
                <p className="font-body text-body-md text-dark-brown pt-gutter-xs">
                  Wild chamomile, sweet orange blossom, crisp floral finish.
                </p>
              </div>
              <div className="p-gutter-md rounded-lg bg-light-surface-container border-2 border-dark-brown">
                <span className="font-mono text-label-md uppercase text-dark-brown">
                  POLLINATOR IMPACT
                </span>
                <p className="font-body text-body-md text-dark-brown pt-gutter-xs">
                  5% of this jar funds 12 sq.ft of urban rooftop wildflowers.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Pair It With Row of 3 Products */}
        <div className="pt-section border-t-2 border-dark-brown flex flex-col gap-gutter-lg">
          <h3 className="font-headline text-headline-lg text-dark-brown">Pair It With</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {PAIR_IT_WITH.map((item) => (
              <article
                key={item.id}
                className={`p-gutter-md rounded-lg ${item.bgClass} border-2 border-dark-brown honey-shadow flex flex-col justify-between gap-gutter-md hover:-translate-y-1 transition-transform duration-state-change`}
              >
                <img
                  src={item.img || HONEY_IMAGES.goldenFizz}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/3] object-cover rounded-md border-2 border-dark-brown"
                />
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-headline text-title-md text-dark-brown">{item.name}</span>
                  <button
                    type="button"
                    onClick={() => onQuickAdd(item.id)}
                    aria-label={`Add ${item.name} to bag`}
                    className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-honey-gold border-2 border-dark-brown font-mono text-title-md text-dark-brown tabular-nums hover:-translate-y-0.5 transition-transform duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-blue"
                  >
                    <span>{formatINR(item.price)}</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      add
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
