import { useState, useCallback } from 'react';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  category: string;
  subcategory?: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  description: string;
  limited?: boolean;
  new?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface WishlistItem extends Product {}

export interface OrderInfo {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  zipCode: string;
  country: string;
  phone: string;
}

export interface NotifyEmail {
  email: string;
  timestamp: Date;
}

// Sample products - organized by category with specific counts
// CLOTHES - 3 items for collection filter
const clothesProducts: Product[] = [
  {
    id: '1',
    name: 'LONG SLEEVE LITXTRA',
    price: 489,
    originalPrice: 650,
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772738551/Yesss_ntryuw.jpg',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80',
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&q=80',
    ],
    category: 'OUTERWEAR',
    subcategory: 'clothes',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Void Black', hex: '#0a0a0a' },
      { name: 'Bone', hex: '#e8e4de' },
      { name: 'Olive Drab', hex: '#556B2F' },
      { name: 'Burgundy', hex: '#800020' },
      { name: 'Navy Storm', hex: '#1a1a3a' },
      { name: 'Charcoal', hex: '#36454F' },
    ],
    description: 'Oversized deconstructed jacket with raw edge detailing.',
    limited: true,
    new: true,
  },
  {
    id: '2',
    name: 'CULTURE ARMLESS TEE',
    price: 145,
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772654452/photo_2026-03-04_20-57-52_t6ntf9.jpg',
    category: 'TOPS',
    subcategory: 'clothes',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Washed Black', hex: '#1a1a1a' },
      { name: 'Storm Grey', hex: '#4a4a4a' },
      { name: 'Off White', hex: '#f5f5f0' },
      { name: 'Rust', hex: '#b7410e' },
      { name: 'Forest Green', hex: '#228B22' },
      { name: 'Vintage Navy', hex: '#2a3a5a' },
      { name: 'Burgundy Wine', hex: '#722F37' },
    ],
    description: 'Premium heavyweight cotton with vintage wash finish.',
    new: true,
  },
  {
    id: '3',
    name: 'SIGNAL HOODIE',
    price: 225,
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772731236/photo_2026-03-05_18-20-21_flsfwv.jpg',
    category: 'TOPS',
    subcategory: 'clothes',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Deep Black', hex: '#0a0a0a' },
      { name: 'Faded Navy', hex: '#1a1a3a' },
      { name: 'Charcoal', hex: '#36454F' },
      { name: 'Heather Grey', hex: '#9AA5B1' },
      { name: 'Burgundy Wine', hex: '#722F37' },
      { name: 'Olive', hex: '#556B2F' },
    ],
    description: 'Heavyweight French terry with embroidered signal graphics.',
    limited: true,
  },
];

// JOGGERS - 2 items for collection filter
const joggersProducts: Product[] = [
  {
    id: '4',
    name: 'CULTURE TECH JOGGERS',
    price: 195,
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772654451/photo_2026-03-04_20-58-02_iitnfp.jpg',
    category: 'BOTTOMS',
    subcategory: 'joggers',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Night Black', hex: '#0a0a0a' },
      { name: 'Cement', hex: '#a0a0a0' },
      { name: 'Olive', hex: '#556B2F' },
      { name: 'Navy', hex: '#000080' },
      { name: 'Maroon', hex: '#800000' },
      { name: 'Charcoal', hex: '#36454F' },
    ],
    description: 'Technical performance joggers with tapered fit and zip pockets.',
    new: true,
  },
  {
    id: '5',
    name: 'DISRUPTION SWEAT JOGGERS',
    price: 175,
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772654477/photo_2026-03-04_20-20-05_dskyoc.jpg',
    category: 'BOTTOMS',
    subcategory: 'joggers',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Washed Black', hex: '#1a1a1a' },
      { name: 'Heather', hex: '#B6B6B4' },
      { name: 'Sage', hex: '#9DC183' },
      { name: 'Stone', hex: '#928E85' },
      { name: 'Burgundy', hex: '#800020' },
    ],
    description: 'Heavyweight fleece joggers with raw edge hem details.',
    limited: true,
  },
];

// CAPS & HATS - 2 items for collection filter
const capsProducts: Product[] = [
  {
    id: '6',
    name: 'SIGNAL SNAPBACK CAP',
    price: 65,
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772654452/photo_2026-03-04_20-57-57_qdsljn.jpg',
    category: 'ACCESSORIES',
    subcategory: 'caps',
    sizes: ['ONE SIZE'],
    colors: [
      { name: 'Pitch Black', hex: '#0a0a0a' },
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Desert Tan', hex: '#C19A6B' },
      { name: 'Olive Drab', hex: '#6B8E23' },
      { name: 'Blood Red', hex: '#8B0000' },
      { name: 'Navy', hex: '#000080' },
    ],
    description: 'Structured snapback with embroidered LITXTRA logo.',
    new: true,
  },
  {
    id: '7',
    name: 'CULTURE DAD HAT',
    price: 55,
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772654451/photo_2026-03-04_20-20-06_lxvcem.jpg',
    category: 'ACCESSORIES',
    subcategory: 'caps',
    sizes: ['ONE SIZE'],
    colors: [
      { name: 'Vintage Black', hex: '#1a1a1a' },
      { name: 'Stone', hex: '#928E85' },
      { name: 'Washed Navy', hex: '#2C3E50' },
      { name: 'Forest', hex: '#228B22' },
      { name: 'Burgundy', hex: '#800020' },
    ],
    description: 'Relaxed fit dad hat with distressed embroidery.',
  },
];

// Additional featured products (for homepage featured drop - 6 items)
const featuredProducts: Product[] = [
  ...clothesProducts.slice(0, 2),
  ...joggersProducts.slice(0, 2),
  ...capsProducts.slice(0, 2),
];

// All products combined (8 for "All Pieces")
export const products: Product[] = [
  ...clothesProducts,
  ...joggersProducts,
  ...capsProducts,
  {
    id: '8',
    name: 'LITXTRA BOMBER JACKET',
    price: 425,
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772738551/Yesss_ntryuw.jpg',
    category: 'OUTERWEAR',
    subcategory: 'clothes',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Jet Black', hex: '#0a0a0a' },
      { name: 'Olive', hex: '#556B2F' },
      { name: 'Tan', hex: '#D2B48C' },
      { name: 'Navy', hex: '#000080' },
      { name: 'Burgundy', hex: '#800020' },
    ],
    description: 'Classic MA-1 bomber with embroidered back panel.',
    new: true,
  },
];

// Collection categories - exact counts as requested
export const collections = {
  clothes: clothesProducts, // 3 items
  joggers: joggersProducts, // 2 items
  caps: capsProducts, // 2 items
  all: products, // 8 items total
};

// Featured products for homepage
export const featuredDrop = featuredProducts;

// New arrivals - exactly 4 items
export const newArrivals = products.filter(p => p.new).slice(0, 4);

// Lookbook images - exactly 5 images for "Worn by the culture" section
export const lookbookImages = [
  'https://res.cloudinary.com/drefcs4o2/image/upload/v1772730877/photo_2026-03-05_18-14-13_xkzxtd.jpg',
  'https://res.cloudinary.com/drefcs4o2/image/upload/v1772730876/photo_2026-03-05_18-14-07_ffwsg8.jpg',
  'https://res.cloudinary.com/drefcs4o2/image/upload/v1772749651/photo_2026-03-05_19-02-14_s5oh4c.jpg',
  'https://res.cloudinary.com/drefcs4o2/image/upload/v1772749714/photo_2026-03-05_23-28-14_gu1cnj.jpg',
  'https://res.cloudinary.com/drefcs4o2/image/upload/v1772749799/photo_2026-03-05_23-29-36_vmkjet.jpg',
];

export const useStore = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [discountCode, setDiscountCode] = useState<string>('');
  const [discountApplied, setDiscountApplied] = useState<number>(0);
  const [notifyEmails, setNotifyEmails] = useState<NotifyEmail[]>([]);
  const [orderInfo, setOrderInfo] = useState<OrderInfo | null>(null);

  const addToCart = useCallback((product: Product, size: string, color: string) => {
    setCart(prev => {
      const existing = prev.find(
        item => item.id === product.id && item.selectedSize === size && item.selectedColor === color
      );
      if (existing) {
        return prev.map(item =>
          item.id === product.id && item.selectedSize === size && item.selectedColor === color
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1, selectedSize: size, selectedColor: color }];
    });
  }, []);

  const removeFromCart = useCallback((productId: string, size: string, color: string) => {
    setCart(prev => prev.filter(
      item => !(item.id === productId && item.selectedSize === size && item.selectedColor === color)
    ));
  }, []);

  const updateQuantity = useCallback((productId: string, size: string, color: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, color);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.id === productId && item.selectedSize === size && item.selectedColor === color
          ? { ...item, quantity }
          : item
      )
    );
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setCart([]);
    setDiscountCode('');
    setDiscountApplied(0);
  }, []);

  const addToWishlist = useCallback((product: Product) => {
    setWishlist(prev => {
      if (prev.find(item => item.id === product.id)) return prev;
      return [...prev, product];
    });
  }, []);

  const removeFromWishlist = useCallback((productId: string) => {
    setWishlist(prev => prev.filter(item => item.id !== productId));
  }, []);

  const isInWishlist = useCallback((productId: string) => {
    return wishlist.some(item => item.id === productId);
  }, [wishlist]);

  const applyDiscount = useCallback((code: string) => {
    const codes: Record<string, number> = {
      'LITXTRA20': 20,
      'CULTURE10': 10,
      'FIRSTDROP': 15,
      'XTRA15': 15,
      'NEWMEMBER': 25,
    };
    if (codes[code.toUpperCase()]) {
      setDiscountCode(code.toUpperCase());
      setDiscountApplied(codes[code.toUpperCase()]);
      return true;
    }
    return false;
  }, []);

  const addNotifyEmail = useCallback((email: string) => {
    setNotifyEmails(prev => [...prev, { email, timestamp: new Date() }]);
    return true;
  }, []);

  const saveOrderInfo = useCallback((info: OrderInfo) => {
    setOrderInfo(info);
  }, []);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const discountAmount = (cartTotal * discountApplied) / 100;
  const finalTotal = cartTotal - discountAmount;
  const shippingCost = cartTotal > 300 ? 0 : 15;
  const grandTotal = finalTotal + shippingCost;

  return {
    cart,
    wishlist,
    cartTotal,
    cartCount,
    finalTotal,
    grandTotal,
    shippingCost,
    discountCode,
    discountApplied,
    discountAmount,
    notifyEmails,
    orderInfo,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    applyDiscount,
    addNotifyEmail,
    saveOrderInfo,
  };
};
