import { type FormEvent, useEffect, useState } from 'react';
import {
  type BagItem,
  formatINR,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
} from '../data/honeypopData';

interface BagDrawerProps {
  isOpen: boolean;
  items: BagItem[];
  discountRate: number;
  onClose: () => void;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onRemove: (id: string) => void;
  onApplyPromo: (rate: number) => void;
}

export function BagDrawer({
  isOpen,
  items,
  discountRate,
  onClose,
  onIncrement,
  onDecrement,
  onRemove,
  onApplyPromo,
}: BagDrawerProps) {
  const [promoCode, setPromoCode] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<string | null>(
    discountRate > 0 ? 'CODE HIVE15 APPLIED — 15% OFF!' : null
  );
  const [checkoutReady, setCheckoutReady] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const unlockedFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const discountedSubtotal = subtotal * (1 - discountRate);
  const shippingCost =
    subtotal === 0 || unlockedFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
  const total = discountedSubtotal + shippingCost;

  const handlePromoSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = promoCode.trim().toUpperCase();
    if (cleaned === 'HIVE15') {
      onApplyPromo(0.15);
      setPromoFeedback('CODE HIVE15 APPLIED — 15% OFF!');
    } else {
      onApplyPromo(0);
      setPromoFeedback('TRY CODE HIVE15 FOR 15% OFF!');
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 z-40 bg-dark-brown/50 backdrop-blur-sm"
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-title"
        className="fixed top-0 right-0 z-50 w-full max-w-md h-screen bg-light-surface border-l-2 border-dark-brown flex flex-col justify-between p-gutter-lg overflow-y-auto"
      >
        <div className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between pb-gutter-md border-b-2 border-dark-brown">
            <h2 id="bag-title" className="font-headline text-headline-md text-dark-brown">
              Your HoneyPot Bag
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Your HoneyPot Bag"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-dark-brown border-2 border-dark-brown honey-shadow-sm hover:bg-honey-gold transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-blue"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          <div className="p-gutter-sm rounded-md bg-warm-yellow border-2 border-dark-brown flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-sm uppercase text-dark-brown">
              {unlockedFreeShipping
                ? 'YOU UNLOCKED FREE SHIPPING!'
                : `ADD ${formatINR(FREE_SHIPPING_THRESHOLD - subtotal)} MORE FOR FREE SHIPPING`}
            </span>
            <div className="w-full h-3 rounded-full bg-light-surface-container-lowest border border-dark-brown overflow-hidden">
              <div
                className="h-full bg-honey-gold transition-all duration-state-change"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {items.length === 0 ? (
              <p className="font-body text-body-md text-light-on-surface-variant py-gutter-md">
                Your HoneyPot Bag is empty. Add a raw or infused jar from the Pantry to begin.
              </p>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-gutter-md p-gutter-sm rounded-md bg-light-surface-container-lowest border-2 border-dark-brown honey-shadow-sm"
                >
                  <img
                    src={item.img}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 object-cover rounded border border-dark-brown shrink-0"
                  />
                  <div className="flex flex-col gap-gutter-xs flex-1 min-w-0">
                    <span className="font-body text-title-md text-dark-brown truncate">
                      {item.name}
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">
                      {item.weight} · {formatINR(item.price)}
                    </span>
                    <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs">
                      <div className="flex items-center gap-gutter-xs">
                        <button
                          type="button"
                          onClick={() => onDecrement(item.id)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-7 h-7 rounded-full bg-light-surface border border-dark-brown font-mono text-label-md cursor-pointer hover:bg-warm-yellow"
                        >
                          -
                        </button>
                        <span className="font-mono text-label-md tabular-nums px-gutter-xs">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onIncrement(item.id)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-7 h-7 rounded-full bg-honey-gold border border-dark-brown font-mono text-label-md cursor-pointer hover:opacity-90"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        className="font-mono text-mono-sm uppercase underline text-cobalt-blue cursor-pointer hover:opacity-80"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="pt-gutter-md mt-gutter-md border-t-2 border-dark-brown flex flex-col gap-gutter-md">
          <form onSubmit={handlePromoSubmit} className="flex items-center gap-gutter-sm">
            <input
              aria-label="Promotional code"
              type="text"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              placeholder="PROMO CODE (HIVE15)"
              className="flex-1 min-w-0 px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest text-dark-brown border-2 border-dark-brown font-mono text-mono-sm uppercase focus:outline-none focus:ring-2 focus:ring-cobalt-blue"
            />
            <button
              type="submit"
              className="px-gutter-md py-gutter-xs rounded-full bg-cobalt-blue text-light-on-tertiary border-2 border-dark-brown font-body text-label-lg shrink-0 cursor-pointer hover:opacity-95"
            >
              Apply
            </button>
          </form>

          {promoFeedback && (
            <p className="font-mono text-mono-sm text-cobalt-blue">{promoFeedback}</p>
          )}

          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-light-on-surface-variant">Subtotal</span>
              <span className="font-mono text-title-md text-dark-brown tabular-nums">
                {formatINR(discountedSubtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-light-on-surface-variant">Shipping</span>
              <span className="font-mono text-title-md text-dark-brown tabular-nums">
                {shippingCost === 0 ? 'FREE' : formatINR(shippingCost)}
              </span>
            </div>
            <div className="flex items-center justify-between pt-gutter-xs border-t border-light-outline-variant">
              <span className="font-headline text-title-lg text-dark-brown">Total</span>
              <span className="font-mono text-title-lg text-dark-brown tabular-nums">
                {formatINR(total)}
              </span>
            </div>
          </div>

          <button
            type="button"
            disabled={items.length === 0}
            onClick={() => {
              if (items.length > 0) setCheckoutReady(true);
            }}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-honey-gold text-dark-brown border-2 border-dark-brown honey-shadow hover:-translate-y-0.5 transition-transform duration-state-change disabled:opacity-50 disabled:hover:translate-y-0 cursor-pointer"
          >
            <span className="font-body text-label-lg">Checkout HoneyPot</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>

          {checkoutReady && items.length > 0 && (
            <p className="font-mono text-mono-sm text-cobalt-blue text-center">
              Sweet! Order preview ready—thanks for supporting the HoneyHive.
            </p>
          )}
        </div>
      </aside>
    </>
  );
}
