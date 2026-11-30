export type ProductCategory = 'raw' | 'infused' | 'bundle';

export interface HoneyProduct {
  id: string;
  name: string;
  weight: string;
  subtitle: string;
  description: string;
  price: number;
  rating: string;
  badgeText: string;
  badgeClasses: string;
  cardBgClass: string;
  textMutedClass: string;
  buttonBgClass: string;
  buttonIcon: 'shopping_bag' | 'auto_awesome';
  buttonLabel: string;
  category: ProductCategory;
  img: string;
}

export interface BagItem {
  id: string;
  name: string;
  weight: string;
  price: number;
  img: string;
  qty: number;
}

export const FREE_SHIPPING_THRESHOLD = 2500;
export const STANDARD_SHIPPING_FEE = 149;

export const HONEY_IMAGES = {
  heroShowcase: '/images/honeypop_1_5611b8a9.jpg',
  storyMeadow: '/images/honeypop_2_ae4f7783.jpg',
  bentoRooftop: '/images/honeypop_3_c32e9062.jpg',
  bentoWildflowers: '/images/honeypop_4_575fddef.jpg',
  bentoSanctuary: '/images/honeypop_5_fb829d68.jpg',
  goldenFizz: '/images/honeypop_6_4ee95829.jpg',
  discoChili: '/images/honeypop_7_018cbd36.jpg',
  velvetLavender: '/images/honeypop_8_6ef98e09.jpg',
  matchaYuzu: '/images/honeypop_9_2f0215ac.jpg',
  midnightBuckwheat: '/images/honeypop_10_6c7215ef.jpg',
  hiveTrio: '/images/honeypop_11_b545b394.jpg',
  featuredDripper: '/images/honeypop_12_71eeb0ca.jpg',
  featuredHoneycomb: '/images/honeypop_13_2d7ba772.jpg',
} as const;

export const PANTRY_PRODUCTS: HoneyProduct[] = [
  {
    id: 'golden-fizz',
    name: 'Golden Fizz Raw Honey',
    weight: '340G',
    subtitle: 'RAW WILDFLOWER · 340G',
    description: 'Bright citrus blossom finish with unfiltered wildflower pollen crystals.',
    price: 1799,
    rating: '★ 4.9 (1.4k)',
    badgeText: 'BESTSELLER',
    badgeClasses: 'bg-honey-gold text-dark-brown border border-dark-brown',
    cardBgClass: 'bg-light-surface-container-low',
    textMutedClass: 'text-light-on-surface-variant',
    buttonBgClass: 'bg-honey-gold text-dark-brown',
    buttonIcon: 'shopping_bag',
    buttonLabel: 'Add to Jar',
    category: 'raw',
    img: HONEY_IMAGES.goldenFizz,
  },
  {
    id: 'disco-chili',
    name: 'Disco Chili Hot Honey',
    weight: '280G',
    subtitle: 'CHILI INFUSED · 280G',
    description: 'Slow-steeped Calabrian chili and smoked habanero kick made for sourdough pizza.',
    price: 1999,
    rating: '★ 4.9 (980)',
    badgeText: 'SPICY DROP',
    badgeClasses: 'bg-coral-pink text-dark-brown border border-dark-brown',
    cardBgClass: 'bg-light-surface-container',
    textMutedClass: 'text-light-on-surface-variant',
    buttonBgClass: 'bg-honey-gold text-dark-brown',
    buttonIcon: 'shopping_bag',
    buttonLabel: 'Add to Jar',
    category: 'infused',
    img: HONEY_IMAGES.discoChili,
  },
  {
    id: 'velvet-lavender',
    name: 'Velvet Lavender Whipped',
    weight: '250G',
    subtitle: 'SPUN BOTANICAL · 250G',
    description: 'Cloud-soft creamed honey whipped for 48 hours with organic French lavender.',
    price: 2199,
    rating: '★ 5.0 (1.1k)',
    badgeText: 'WHIPPED',
    badgeClasses: 'bg-cobalt-blue text-light-on-tertiary border border-dark-brown',
    cardBgClass: 'bg-light-surface-container-high',
    textMutedClass: 'text-light-on-surface-variant',
    buttonBgClass: 'bg-honey-gold text-dark-brown',
    buttonIcon: 'shopping_bag',
    buttonLabel: 'Add to Jar',
    category: 'infused',
    img: HONEY_IMAGES.velvetLavender,
  },
  {
    id: 'matcha-yuzu',
    name: 'Matcha Yuzu Nectar',
    weight: '250G',
    subtitle: 'UJI MATCHA · 250G',
    description: 'Ceremonial Uji matcha folded into tangy yuzu honey—instant iced oat latte upgrade.',
    price: 2299,
    rating: '★ 4.8 (740)',
    badgeText: 'LIMITED',
    badgeClasses: 'bg-coral-pink text-dark-brown border border-dark-brown',
    cardBgClass: 'bg-light-surface-container-lowest',
    textMutedClass: 'text-light-on-surface-variant',
    buttonBgClass: 'bg-honey-gold text-dark-brown',
    buttonIcon: 'shopping_bag',
    buttonLabel: 'Add to Jar',
    category: 'infused',
    img: HONEY_IMAGES.matchaYuzu,
  },
  {
    id: 'midnight-buckwheat',
    name: 'Midnight Buckwheat Reserve',
    weight: '340G',
    subtitle: 'DARK RAW · 340G',
    description: 'Rich, malty molasses depth packed with antioxidants for espresso and aged cheese.',
    price: 1899,
    rating: '★ 4.9 (620)',
    badgeText: 'SINGLE ORIGIN',
    badgeClasses: 'bg-dark-brown text-warm-yellow border border-dark-brown',
    cardBgClass: 'bg-light-surface-container-highest',
    textMutedClass: 'text-light-on-surface-variant',
    buttonBgClass: 'bg-honey-gold text-dark-brown',
    buttonIcon: 'shopping_bag',
    buttonLabel: 'Add to Jar',
    category: 'raw',
    img: HONEY_IMAGES.midnightBuckwheat,
  },
  {
    id: 'hive-trio',
    name: 'The Hive Trio Tasting Box',
    weight: '3 × 180G',
    subtitle: 'GIFT SET · 3 × 180G',
    description: 'Golden Fizz, Disco Chili, and Velvet Lavender boxed up for housewarmings or desk snacks.',
    price: 4499,
    rating: '★ 5.0 (1.8k)',
    badgeText: 'SAVE 15%',
    badgeClasses: 'bg-cobalt-blue text-light-on-tertiary border border-dark-brown',
    cardBgClass: 'bg-honey-gold',
    textMutedClass: 'text-dark-brown',
    buttonBgClass: 'bg-dark-brown text-honey-gold',
    buttonIcon: 'auto_awesome',
    buttonLabel: 'Snag Bundle',
    category: 'bundle',
    img: HONEY_IMAGES.hiveTrio,
  },
];

export const FEATURED_GALLERY = [
  {
    id: 'jar-front',
    src: HONEY_IMAGES.goldenFizz,
    alt: 'Golden Fizz jar front',
  },
  {
    id: 'dripper-texture',
    src: HONEY_IMAGES.featuredDripper,
    alt: 'Honey dripper texture',
  },
  {
    id: 'raw-honeycomb',
    src: HONEY_IMAGES.featuredHoneycomb,
    alt: 'Raw honeycomb beside jar',
  },
];

export const FEATURED_PACKS = [
  { pack: '340G JAR', price: 1799, label: '340G JAR · ₹1,799' },
  { pack: 'DUO PACK', price: 3399, label: 'DUO PACK · ₹3,399' },
  { pack: 'TRIO BOX', price: 4499, label: 'TRIO BOX · ₹4,499' },
];

export const PAIR_IT_WITH = [
  {
    id: 'disco-chili',
    name: 'Disco Chili Hot Honey',
    price: 1999,
    img: HONEY_IMAGES.discoChili,
    bgClass: 'bg-light-surface-container',
  },
  {
    id: 'velvet-lavender',
    name: 'Velvet Lavender Whipped',
    price: 2199,
    img: HONEY_IMAGES.velvetLavender,
    bgClass: 'bg-light-surface-container-high',
  },
  {
    id: 'matcha-yuzu',
    name: 'Matcha Yuzu Nectar',
    price: 2299,
    img: HONEY_IMAGES.matchaYuzu,
    bgClass: 'bg-light-surface-container-lowest',
  },
];

export const CUSTOMER_REVIEWS = [
  {
    quote:
      '"Disco Chili on sourdough pizza completely ruined regular honey for me. Zero fake heat, pure liquid gold."',
    author: '@aanya_bakes · Disco Chili',
    cardBg: 'bg-light-surface-container-low',
    starsBg: 'bg-honey-gold border border-dark-brown text-dark-brown',
  },
  {
    quote:
      '"Stirred Matcha Yuzu into my morning iced oat latte and my whole studio asked where the jar came from."',
    author: '@rohan_matcha · Matcha Yuzu',
    cardBg: 'bg-light-surface-container',
    starsBg: 'bg-coral-pink border border-dark-brown text-dark-brown',
  },
  {
    quote:
      '"Velvet Lavender Whipped spreads like butter on warm brioche. Love that the glass jar stays on my counter."',
    author: '@meera_table · Velvet Lavender',
    cardBg: 'bg-light-surface-container-high',
    starsBg: 'bg-cobalt-blue text-light-on-tertiary',
  },
];

export const INITIAL_BAG: BagItem[] = [
  {
    id: 'golden-fizz',
    name: 'Golden Fizz Raw Honey',
    weight: '340G',
    price: 1799,
    img: HONEY_IMAGES.goldenFizz,
    qty: 1,
  },
  {
    id: 'disco-chili',
    name: 'Disco Chili Hot Honey',
    weight: '280G',
    price: 1999,
    img: HONEY_IMAGES.discoChili,
    qty: 1,
  },
];

export function formatINR(val: number): string {
  return '₹' + Math.round(val).toLocaleString('en-IN');
}
