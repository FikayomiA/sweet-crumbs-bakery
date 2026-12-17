export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  badge?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'chocolate-cake',
    name: 'Chocolate Cake',
    description:
      'Rich, moist layers of dark chocolate sponge finished with silky ganache frosting.',
    price: 18000,
    image:
      'https://images.pexels.com/photos/10620462/pexels-photo-10620462.jpeg?auto=compress&cs=tinysrgb&w=760&h=560&fit=crop',
    badge: 'Bestseller',
  },
  {
    id: 'vanilla-cupcakes',
    name: 'Vanilla Cupcakes',
    description:
      'Fluffy vanilla bean cupcakes crowned with swirled buttercream frosting.',
    price: 8000,
    image:
      'https://images.pexels.com/photos/853006/pexels-photo-853006.jpeg?auto=compress&cs=tinysrgb&w=760&h=560&fit=crop',
  },
  {
    id: 'butter-croissants',
    name: 'Butter Croissants',
    description:
      'Golden, flaky croissants laminated with pure butter — crisp outside, tender within.',
    price: 3500,
    image:
      'https://images.pexels.com/photos/20002837/pexels-photo-20002837.jpeg?auto=compress&cs=tinysrgb&w=760&h=560&fit=crop',
    badge: 'Baked Daily',
  },
  {
    id: 'chocolate-doughnuts',
    name: 'Chocolate Doughnuts',
    description:
      'Soft, pillowy doughnuts dipped in glossy chocolate glaze and festive sprinkles.',
    price: 2500,
    image:
      'https://images.pexels.com/photos/1346263/pexels-photo-1346263.jpeg?auto=compress&cs=tinysrgb&w=760&h=560&fit=crop',
  },
  {
    id: 'red-velvet-cake',
    name: 'Red Velvet Cake',
    description:
      'Classic red velvet layers with smooth cream cheese frosting and a hint of cocoa.',
    price: 20000,
    image:
      'https://images.pexels.com/photos/5112676/pexels-photo-5112676.jpeg?auto=compress&cs=tinysrgb&w=760&h=560&fit=crop',
    badge: 'Party Favourite',
  },
  {
    id: 'fresh-cookies',
    name: 'Freshly Baked Cookies',
    description:
      'Chewy chocolate chip cookies, straight from the oven with melty pockets of chocolate.',
    price: 5000,
    image:
      'https://images.pexels.com/photos/8081574/pexels-photo-8081574.jpeg?auto=compress&cs=tinysrgb&w=760&h=560&fit=crop',
  },
];

export type GalleryCategory = 'Cakes' | 'Cupcakes' | 'Pastries' | 'Cookies';

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
}

export const GALLERY_CATEGORIES = ['All', 'Cakes', 'Cupcakes', 'Pastries', 'Cookies'] as const;
export type GalleryFilter = (typeof GALLERY_CATEGORIES)[number];

export const GALLERY: GalleryItem[] = [
  {
    src: 'https://images.pexels.com/photos/17315403/pexels-photo-17315403.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Luxurious tiered wedding cake surrounded by elegant flower arrangements',
    caption: 'Wedding cake in full bloom',
    category: 'Cakes',
  },
  {
    src: 'https://images.pexels.com/photos/10620462/pexels-photo-10620462.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Rich chocolate layer cake with glossy frosting',
    caption: 'Signature chocolate cake',
    category: 'Cakes',
  },
  {
    src: 'https://images.pexels.com/photos/137485/pexels-photo-137485.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Birthday cake with lit candles glowing in celebration',
    caption: 'Birthday wishes',
    category: 'Cakes',
  },
  {
    src: 'https://images.pexels.com/photos/12927134/pexels-photo-12927134.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Chocolate cake slices adorned with fresh strawberries and chocolate rounds',
    caption: 'Chocolate celebration cake',
    category: 'Cakes',
  },
  {
    src: 'https://images.pexels.com/photos/11712500/pexels-photo-11712500.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Two-tier wedding cake adorned with white roses',
    caption: 'Two-tier wedding cake',
    category: 'Cakes',
  },
  {
    src: 'https://images.pexels.com/photos/5112676/pexels-photo-5112676.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Red velvet cake slice with cream cheese frosting and fresh berries',
    caption: 'Red velvet with berries',
    category: 'Cakes',
  },
  {
    src: 'https://images.pexels.com/photos/32421567/pexels-photo-32421567.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Cupcakes topped with buttercream frosting and colorful sprinkles',
    caption: 'Buttercream cupcake tray',
    category: 'Cupcakes',
  },
  {
    src: 'https://images.pexels.com/photos/4981623/pexels-photo-4981623.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Colorful cupcakes with vibrant icing and sprinkles in a bakery display',
    caption: 'Rainbow icing cupcakes',
    category: 'Cupcakes',
  },
  {
    src: 'https://images.pexels.com/photos/1099148/pexels-photo-1099148.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Homemade cupcakes with colorful swirled icing',
    caption: 'Party cupcakes, any colour',
    category: 'Cupcakes',
  },
  {
    src: 'https://images.pexels.com/photos/853006/pexels-photo-853006.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Pink-frosted cupcakes arranged in a close-up view',
    caption: 'Pink buttercream swirls',
    category: 'Cupcakes',
  },
  {
    src: 'https://images.pexels.com/photos/20002837/pexels-photo-20002837.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Golden flaky croissants cooling on a wire rack',
    caption: 'Fresh croissants, ready to go',
    category: 'Pastries',
  },
  {
    src: 'https://images.pexels.com/photos/30632253/pexels-photo-30632253.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Assortment of flaky pastries including croissants and nut-filled danish',
    caption: 'Danish pastry selection',
    category: 'Pastries',
  },
  {
    src: 'https://images.pexels.com/photos/1346263/pexels-photo-1346263.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Chocolate glazed doughnuts with sprinkles on a plate',
    caption: 'Chocolate doughnuts',
    category: 'Pastries',
  },
  {
    src: 'https://images.pexels.com/photos/40408087/pexels-photo-40408087.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'A delicious selection of pastries and breads on display in a cozy bakery',
    caption: 'Morning pastry spread',
    category: 'Pastries',
  },
  {
    src: 'https://images.pexels.com/photos/9242434/pexels-photo-9242434.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Assortment of pastries including chocolate-filled croissants and cinnamon twists',
    caption: 'Croissants and cinnamon twists',
    category: 'Pastries',
  },
  {
    src: 'https://images.pexels.com/photos/8081574/pexels-photo-8081574.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Freshly baked chocolate chip cookies on a plate',
    caption: 'Chocolate chip cookies',
    category: 'Cookies',
  },
  {
    src: 'https://images.pexels.com/photos/12811289/pexels-photo-12811289.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'A batch of chocolate chip cookies resting on a cloth',
    caption: 'Cookies, warm from the oven',
    category: 'Cookies',
  },
  {
    src: 'https://images.pexels.com/photos/13815328/pexels-photo-13815328.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    alt: 'Chocolate chip cookies cooling on a wire rack',
    caption: 'Cookie cooling rack',
    category: 'Cookies',
  },
];

export const ABOUT_IMAGE =
  'https://images.pexels.com/photos/32459865/pexels-photo-32459865.jpeg?auto=compress&cs=tinysrgb&w=900&h=1100&fit=crop';

export const HERO_IMAGE =
  'https://images.pexels.com/photos/41609412/pexels-photo-41609412.jpeg?auto=compress&cs=tinysrgb&w=1600';

export const formatNaira = (amount: number): string =>
  `₦${amount.toLocaleString('en-NG')}`;
