import { useState } from 'react';
import { formatINR, PANTRY_PRODUCTS, type ProductCategory } from '../data/honeypopData';

type FilterValue = 'all' | ProductCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All Drops' },
  { value: 'raw', label: 'Raw Jars' },
  { value: 'infused', label: 'Infused & Whipped' },
  { value: 'bundle', label: 'Bundles' },
];

interface PantrySectionProps {
  onQuickAdd: (productId: string) => void;
}

export function PantrySection({ onQuickAdd }: PantrySectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');

  const visibleProducts =
    activeFilter === 'all'
      ? PANTRY_PRODUCTS
      : PANTRY_PRODUCTS.filter((p) => p.category === activeFilter);

  return (
    <section id="pantry" className="bg-honeycomb border-b-2 border-dark-brown py-section-lg">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="inline-flex w-fit px-gutter-md py-gutter-xs rounded-full bg-cobalt-blue text-light-on-tertiary border-2 border-dark-brown font-mono text-label-md uppercase">
              ALL 6 SMALL-BATCH HONEYS
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-dark-brown text-balance">
              The HoneyPop Pantry
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter honey products">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.value)}
                  className={`px-gutter-md py-gutter-sm rounded-full border-2 border-dark-brown font-mono text-label-md uppercase transition-colors duration-state-change whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-blue ${
                    isActive
                      ? 'bg-dark-brown text-honey-gold'
                      : 'bg-light-surface-container-lowest text-dark-brown hover:bg-warm-yellow'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              className={`h-full flex flex-col justify-between gap-gutter-md p-gutter-md rounded-lg ${product.cardBgClass} border-2 border-dark-brown honey-shadow hover:-translate-y-1 transition-transform duration-state-change ease-state-change`}
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span
                    className={`px-gutter-sm py-gutter-xs rounded-full font-mono text-label-md uppercase whitespace-nowrap ${product.badgeClasses}`}
                  >
                    {product.badgeText}
                  </span>
                  <span className="font-mono text-mono-sm text-dark-brown tabular-nums whitespace-nowrap">
                    {product.rating}
                  </span>
                </div>

                <div className="w-full aspect-[4/3] rounded-md overflow-hidden border-2 border-dark-brown bg-light-surface-container-lowest">
                  <img
                    src={product.img}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <span className={`font-mono text-mono-sm uppercase ${product.textMutedClass}`}>
                    {product.subtitle}
                  </span>
                  <h3 className="font-headline text-title-lg text-dark-brown text-balance">
                    {product.name}
                  </h3>
                  <p className={`font-body text-body-md ${product.textMutedClass} text-pretty`}>
                    {product.description}
                  </p>
                </div>
              </div>

              <footer className="flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t-2 border-dark-brown">
                <span className="font-mono text-title-lg text-dark-brown tabular-nums">
                  {formatINR(product.price)}
                </span>
                <button
                  type="button"
                  onClick={() => onQuickAdd(product.id)}
                  className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full ${product.buttonBgClass} border-2 border-dark-brown honey-shadow-sm hover:-translate-y-0.5 transition-transform duration-state-change ease-state-change whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-blue`}
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {product.buttonIcon}
                  </span>
                  <span className="font-body text-label-lg">{product.buttonLabel}</span>
                </button>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
