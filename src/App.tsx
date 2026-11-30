import { useEffect, useState } from 'react';
import { BagDrawer } from './components/BagDrawer';
import { FeaturedSection } from './components/FeaturedSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PantrySection } from './components/PantrySection';
import { ReviewsAndNextDrop } from './components/ReviewsAndNextDrop';
import { StoryAndPollinators } from './components/StoryAndPollinators';
import {
  type BagItem,
  HONEY_IMAGES,
  INITIAL_BAG,
  PANTRY_PRODUCTS,
} from './data/honeypopData';

const STORAGE_KEY_BAG = 'honeypop_bag_v1';
const STORAGE_KEY_DISCOUNT = 'honeypop_discount_v1';

export default function App() {
  const [bagItems, setBagItems] = useState<BagItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_BAG);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_BAG;
  });

  const [discountRate, setDiscountRate] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_DISCOUNT);
      if (saved) return Number(saved) || 0;
    } catch {
      // ignore
    }
    return 0;
  });

  const [isBagOpen, setIsBagOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_BAG, JSON.stringify(bagItems));
    } catch {
      // ignore
    }
  }, [bagItems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_DISCOUNT, String(discountRate));
    } catch {
      // ignore
    }
  }, [discountRate]);

  const handleQuickAdd = (productId: string) => {
    const product = PANTRY_PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    setBagItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          weight: product.weight,
          price: product.price,
          img: product.img,
          qty: 1,
        },
      ];
    });
    setIsBagOpen(true);
  };

  const handleAddFeatured = (pack: string, price: number) => {
    const key = `featured-${pack}`;
    setBagItems((prev) => {
      const existing = prev.find((item) => item.id === key);
      if (existing) {
        return prev.map((item) =>
          item.id === key ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: key,
          name: 'Golden Fizz Raw Honey',
          weight: pack,
          price,
          img: HONEY_IMAGES.goldenFizz,
          qty: 1,
        },
      ];
    });
    setIsBagOpen(true);
  };

  const handleIncrement = (id: string) => {
    setBagItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item))
    );
  };

  const handleDecrement = (id: string) => {
    setBagItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemove = (id: string) => {
    setBagItems((prev) => prev.filter((item) => item.id !== id));
  };

  const bagCount = bagItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Navbar bagCount={bagCount} onOpenBag={() => setIsBagOpen(true)} />

      <main id="top" className="flex-1">
        <HeroSection onQuickAdd={handleQuickAdd} />
        <StoryAndPollinators />
        <PantrySection onQuickAdd={handleQuickAdd} />
        <FeaturedSection
          onAddFeatured={handleAddFeatured}
          onQuickAdd={handleQuickAdd}
        />
        <ReviewsAndNextDrop />
      </main>

      <BagDrawer
        isOpen={isBagOpen}
        items={bagItems}
        discountRate={discountRate}
        onClose={() => setIsBagOpen(false)}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onRemove={handleRemove}
        onApplyPromo={setDiscountRate}
      />
    </div>
  );
}
