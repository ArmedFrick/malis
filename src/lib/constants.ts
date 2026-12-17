export const RESTAURANT = {
  name: "Malis",
  fullName: "Malis Restaurant",
  tagline: "Authentic Cambodian Fine Dining",
  description:
    "A Khmer restaurant in Phnom Penh celebrating Cambodia's culinary heritage — traditional flavours presented with contemporary elegance.",
  disclaimer: "This is an unofficial portfolio redesign concept, not affiliated with Malis Restaurant.",
  detailsNote: "Contact details and opening hours are shown for this concept — please confirm them directly with the restaurant.",
  menuNote: "Sample menu for this concept. Dishes, descriptions and photos are illustrative and may differ from Malis's current menu. Prices are confirmed in the restaurant.",
  phone: "+855 15 814 888",
  address: "No. 136, Norodom Boulevard, Phnom Penh, Cambodia",
  hours: [
    { day: "Monday – Friday", time: "11:00 AM – 10:00 PM" },
    { day: "Saturday", time: "10:00 AM – 11:00 PM" },
    { day: "Sunday", time: "10:00 AM – 9:00 PM" },
  ],
} as const;

export type MenuItem = {
  id: string;
  name: string;
  nameKh?: string;
  description: string;
  price: number | null;
  priceNote?: string;
  image: string;
  category: string;
  badge?: string;
  available: boolean;
  spicy?: boolean;
  vegetarian?: boolean;
};

export type MenuCategory = {
  name: string;
  slug: string;
  description: string;
  image: string;
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    name: "Appetizers",
    slug: "appetizers",
    description: "Traditional Khmer starters and sharing plates",
    image: "https://images.unsplash.com/photo-1541014741259-de529411b96a?w=600&h=400&fit=crop",
  },
  {
    name: "Soups",
    slug: "soups",
    description: "Aromatic broths and hearty Cambodian soups",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&h=400&fit=crop",
  },
  {
    name: "Main Courses",
    slug: "main-courses",
    description: "Signature Khmer dishes and grilled specialties",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop",
  },
  {
    name: "Noodles & Rice",
    slug: "noodles-rice",
    description: "Classic Cambodian noodles and fragrant rice dishes",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop",
  },
  {
    name: "Desserts",
    slug: "desserts",
    description: "Traditional Khmer sweets and seasonal fruits",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&h=400&fit=crop",
  },
  {
    name: "Beverages",
    slug: "beverages",
    description: "Fresh juices, cocktails, and Cambodian coffee",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&h=400&fit=crop",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Appetizers
  {
    id: "a1",
    name: "Fish Amok",
    nameKh: "អាម៉ុកត្រី",
    description: "Cambodia's national dish — freshwater fish steamed in a fragrant coconut curry custard with slok ngor leaves, served in a banana leaf",
    price: null,
    priceNote: "Price available in restaurant",
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&h=600&fit=crop",
    category: "main-courses",
    badge: "Khmer Classic",
    available: true,
  },
  {
    id: "a2",
    name: "Takeo Sausages",
    nameKh: "ត្រកួនតាកែវ",
    description: "Traditional Cambodian pork sausages from Takeo province, grilled and served with fresh herbs, pickled vegetables, and dipping sauce",
    price: null,
    priceNote: "Price available in restaurant",
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=600&h=600&fit=crop",
    category: "appetizers",
    badge: "Khmer Classic",
    available: true,
  },
  {
    id: "a3",
    name: "Fresh Spring Rolls",
    description: "Delicate rice paper rolls filled with fresh herbs, vermicelli noodles, and shrimp, served with a tangy peanut dipping sauce",
    price: null,
    priceNote: "Price available in restaurant",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=600&h=600&fit=crop",
    category: "appetizers",
    available: true,
  },
  // Soups
  {
    id: "s1",
    name: "Samlor Korko",
    nameKh: "សម្លកកូរ",
    description: "A rich, traditional Khmer soup with mixed vegetables, herbs, and prahok paste — often considered Cambodia's signature soup",
    price: null,
    priceNote: "Price available in restaurant",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&h=600&fit=crop",
    category: "soups",
    badge: "Khmer Classic",
    available: true,
  },
  {
    id: "s2",
    name: "Khmer Noodle Soup",
    nameKh: "គុយទាវ",
    description: "Aromatic pork and prawn broth with rice noodles, bean sprouts, fresh herbs, and crispy shallots",
    price: null,
    priceNote: "Price available in restaurant",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=600&fit=crop",
    category: "soups",
    available: true,
  },
  // Main Courses
  {
    id: "m1",
    name: "Saraman Beef",
    nameKh: "សារ៉ាម៉ង់សាច់គោ",
    description: "Tender beef slowly braised in a rich, aromatic Saraman curry sauce with roasted coconut, star anise, and cardamom",
    price: null,
    priceNote: "Price available in restaurant",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=600&fit=crop",
    category: "main-courses",
    badge: "Khmer Classic",
    available: true,
  },
  {
    id: "m2",
    name: "Mak Mee",
    nameKh: "មាក់មី",
    description: "Stir-fried egg noodles with a rich sauce of minced pork, vegetables, and aromatic spices",
    price: null,
    priceNote: "Price available in restaurant",
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600&h=600&fit=crop",
    category: "main-courses",
    badge: "Khmer Classic",
    available: true,
  },
  {
    id: "m3",
    name: "Grilled Mekong River Fish",
    description: "Whole freshwater fish grilled over charcoal, served with a green mango salad and tangy Khmer dipping sauce",
    price: null,
    priceNote: "Price available in restaurant",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&h=600&fit=crop",
    category: "main-courses",
    available: true,
  },
  {
    id: "m4",
    name: "Loc Lac",
    nameKh: "ឡុកឡាក់",
    description: "Stir-fried marinated beef cubes served on a bed of fresh greens with a lime and black pepper dipping sauce, topped with a fried egg",
    price: null,
    priceNote: "Price available in restaurant",
    image: "https://images.unsplash.com/photo-1558030006-450675393462?w=600&h=600&fit=crop",
    category: "main-courses",
    badge: "Khmer Classic",
    available: true,
  },
  // Noodles & Rice
  {
    id: "n1",
    name: "Bai Sach Chrouk",
    nameKh: "បាយសាច់ជ្រូក",
    description: "Cambodia's beloved breakfast — thinly sliced pork marinated in coconut milk and garlic, grilled and served over broken rice with pickled daikon",
    price: null,
    priceNote: "Price available in restaurant",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&h=600&fit=crop",
    category: "noodles-rice",
    badge: "Khmer Classic",
    available: true,
  },
  {
    id: "n2",
    name: "Kampot Pepper Fried Rice",
    description: "Fragrant jasmine rice wok-fried with vegetables, egg, and the celebrated Kampot pepper — served with fresh herbs",
    price: null,
    priceNote: "Price available in restaurant",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=600&fit=crop",
    category: "noodles-rice",
    available: true,
  },
  // Desserts
  {
    id: "d1",
    name: "Mango Sticky Rice",
    nameKh: "បាយដំណើបស្វាយ",
    description: "Sweet coconut sticky rice topped with ripe mango slices and toasted sesame seeds",
    price: null,
    priceNote: "Price available in restaurant",
    image: "https://images.unsplash.com/photo-1621293954908-907159247fc8?w=600&h=600&fit=crop",
    category: "desserts",
    available: true,
  },
  {
    id: "d2",
    name: "Num Ansom Chek",
    nameKh: "នំអន្សមចេក",
    description: "Traditional Khmer banana cake wrapped in banana leaf, steamed with coconut milk and sticky rice",
    price: null,
    priceNote: "Price available in restaurant",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&h=600&fit=crop",
    category: "desserts",
    available: true,
  },
  // Beverages
  {
    id: "b1",
    name: "Cambodian Iced Coffee",
    nameKh: "កាហ្វេទឹកកក",
    description: "Strong Cambodian roast coffee with sweetened condensed milk, served over ice",
    price: null,
    priceNote: "Price available in restaurant",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=600&fit=crop",
    category: "beverages",
    badge: "Khmer Classic",
    available: true,
  },
  {
    id: "b2",
    name: "Fresh Coconut Water",
    description: "Chilled young coconut, served fresh with a straw",
    price: null,
    priceNote: "Price available in restaurant",
    image: "https://images.unsplash.com/photo-1580984969071-a8da5656c2fb?w=600&h=600&fit=crop",
    category: "beverages",
    available: true,
  },
  {
    id: "b3",
    name: "Lemongrass & Ginger Tea",
    description: "Freshly brewed lemongrass and ginger, sweetened with palm sugar — served hot or iced",
    price: null,
    priceNote: "Price available in restaurant",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&h=600&fit=crop",
    category: "beverages",
    available: true,
  },
];

export const FEATURED_ITEMS = MENU_ITEMS.filter((item) => item.badge);
