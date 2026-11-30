import { useState } from 'react';

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_LINKS = [
  { href: '#story', label: 'Our Story' },
  { href: '#pollinators', label: 'Pollinators' },
  { href: '#pantry', label: 'The Pantry' },
  { href: '#featured', label: 'Featured Jar' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#next-drop', label: 'Next Drop' },
];

export function Navbar({ bagCount, onOpenBag }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-dark-brown text-warm-yellow py-gutter-xs px-gutter-md md:px-page-margin border-b-2 border-dark-brown">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-gutter-md">
          <span className="font-mono text-mono-sm uppercase tracking-wider">
            SMALL-BATCH AUTUMN HARVEST · 100% RAW &amp; UNFILTERED
          </span>
          <span className="hidden sm:inline font-mono text-mono-sm uppercase text-honey-gold whitespace-nowrap shrink-0">
            FREE SHIPPING OVER ₹2,500 · CODE: HIVE15
          </span>
        </div>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-30 bg-light-surface border-b-2 border-dark-brown">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
          <a
            href="#top"
            className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-blue rounded-full"
          >
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-honey-gold border-2 border-dark-brown honey-shadow-sm shrink-0">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <ellipse cx="12" cy="13" rx="6" ry="5" fill="#FF6B6B" stroke="#2A1810" strokeWidth="2" />
                <path d="M9 9C9 6.5 11 5 12 5C13 5 15 6.5 15 9" stroke="#2A1810" strokeWidth="2" strokeLinecap="round" />
                <path d="M7 13H17" stroke="#2A1810" strokeWidth="2" />
              </svg>
            </span>
            <span className="font-headline text-headline-md text-dark-brown whitespace-nowrap">
              HoneyPop
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-lg">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-label-lg text-dark-brown hover:text-cobalt-blue transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-blue rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <a
              href="#next-drop"
              className="hidden sm:inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-lowest text-dark-brown border-2 border-dark-brown honey-shadow-sm hover:-translate-y-0.5 transition-transform duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-blue"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                person
              </span>
              <span className="font-body text-label-lg">Join Hive</span>
            </a>

            <button
              id="open-bag-btn"
              type="button"
              onClick={onOpenBag}
              aria-label="Open HoneyPot Bag"
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-honey-gold text-dark-brown border-2 border-dark-brown honey-shadow-sm hover:-translate-y-0.5 transition-transform duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-blue"
            >
              <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                shopping_bag
              </span>
              <span
                id="bag-count"
                className="inline-flex items-center justify-center px-gutter-xs rounded-full bg-dark-brown text-honey-gold font-mono text-label-md tabular-nums"
              >
                {bagCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-dark-brown border-2 border-dark-brown honey-shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-blue"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden border-t-2 border-dark-brown bg-warm-yellow px-gutter-md py-gutter-md flex flex-col gap-gutter-sm"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-body text-label-lg text-dark-brown hover:text-cobalt-blue py-gutter-xs"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#next-drop"
              onClick={() => setMobileMenuOpen(false)}
              className="sm:hidden inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-lowest text-dark-brown border-2 border-dark-brown honey-shadow-sm mt-gutter-xs"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                person
              </span>
              <span className="font-body text-label-lg">Join Hive</span>
            </a>
          </nav>
        )}
      </header>
    </>
  );
}
