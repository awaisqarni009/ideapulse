export interface ProductColor {
  name: string;
  hex: string;
  bgClass: string;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
  fitFeedback: 'Runs Small' | 'True to Size' | 'Runs Large' | 'Oversized';
}

export type ProductCategoryId = 'hoodie' | 'jacket' | 'cargo' | 'tee' | 'accessories';

export interface Product {
  id: string;
  title: string;
  slug: string;
  subtitle: string;
  price: number;
  originalPrice?: number;
  discountOffer?: string;
  category: ProductCategoryId;
  subcategory:
    | 'pullover'
    | 'zip_up'
    | 'bomber'
    | 'puffer'
    | 'techwear'
    | 'windbreaker'
    | 'cargo_pant'
    | 'oversized_tee'
    | 'headwear'
    | 'bag';
  badge?: 'Bestseller' | 'New drop' | 'Limited run' | 'Low stock' | string;
  description: string;
  fabricDetails: string[];
  features: string[];
  weightGsm: number;
  fit: 'Boxy Oversized' | 'Relaxed Fit' | 'Athletic Regular' | 'Ergonomic Techwear';
  colors: ProductColor[];
  sizes: ('S' | 'M' | 'L' | 'XL' | 'XXL')[];
  image: string;
  secondaryImage?: string;
  images?: string[];
  stock: number;
  rating: number;
  reviewsCount: number;
  isFeatured?: boolean;
  reviews?: ProductReview[];
}

export const PRODUCTS: Product[] = [
  // === HOODIES (4) ===
  {
    id: 'pw-01',
    title: 'Shadow Matrix Hoodie',
    slug: 'shadow-matrix-hoodie',
    subtitle: '500 GSM loopback French terry',
    price: 98,
    originalPrice: 125,
    category: 'hoodie',
    subcategory: 'pullover',
    badge: 'Bestseller',
    description:
      'Engineered from dense 500 GSM organic French terry cotton with a dry hand feel. Designed with dropped shoulders, double-layered architectural hood, and concealed kangaroo pocket with hidden zippered compartments.',
    fabricDetails: [
      '100% GOTS-certified heavyweight organic cotton',
      '500 GSM luxury loopback French terry knit',
      'Pre-shrunk vintage enzyme wash',
      'Double-needle reinforced tonal flatlock stitching',
    ],
    features: [
      'Architectural double-lined hood that stands erect without drawstrings',
      'Ergonomic ribbed side panels for maximum mobility',
      'Concealed internal kangaroo zip pocket for phone & cards',
      'Heavyweight 2x2 ribbing at hem and cuffs',
    ],
    weightGsm: 500,
    fit: 'Boxy Oversized',
    colors: [
      { name: 'Onyx Black', hex: '#15181B', bgClass: 'bg-[#15181B]' },
      { name: 'Charcoal', hex: '#262930', bgClass: 'bg-[#262930]' },
      { name: 'Bone White', hex: '#DEDBD2', bgClass: 'bg-[#DEDBD2]' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    image: '/images/products/pk-hoodie-onyx.jpg',
    secondaryImage: '/images/products/pk-hoodie-charcoal.jpg',
    stock: 14,
    rating: 4.95,
    reviewsCount: 184,
    isFeatured: true,
    reviews: [
      {
        id: 'rev-1',
        author: 'Zainab M.',
        rating: 5,
        date: '2 days ago',
        comment:
          'The weight of this hoodie is unbelievable. 500 GSM feels substantial and holds its silhouette in Lahore winter.',
        verified: true,
        fitFeedback: 'Oversized',
      },
    ],
  },
  {
    id: 'pw-02',
    title: 'Lahore Bone Boxy Hoodie',
    slug: 'lahore-bone-boxy-hoodie',
    subtitle: '500 GSM unbleached organic French terry',
    price: 102,
    originalPrice: 128,
    category: 'hoodie',
    subcategory: 'pullover',
    badge: 'New drop',
    description:
      'Clean architectural silhouette cut in unbleached bone-white 500 GSM French terry. Features structured raglan sleeves, zero-sag hem ribbing, and ultra-soft brushed interior.',
    fabricDetails: [
      '500 GSM heavyweight combed organic cotton',
      'Enzyme-softened dry matte exterior',
      'Reinforced shoulder seams for boxy drape',
    ],
    features: [
      'Double-layered self-standing hood',
      'Dropped shoulder cropped boxy cut',
      'Zero-shrinkage pre-washed finish',
    ],
    weightGsm: 500,
    fit: 'Boxy Oversized',
    colors: [
      { name: 'Bone White', hex: '#DEDBD2', bgClass: 'bg-[#DEDBD2]' },
      { name: 'Onyx Black', hex: '#15181B', bgClass: 'bg-[#15181B]' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    image: '/images/products/pk-hoodie-bone.jpg',
    secondaryImage: '/images/products/pk-hoodie-onyx.jpg',
    stock: 18,
    rating: 4.92,
    reviewsCount: 112,
    isFeatured: true,
  },
  {
    id: 'pw-03',
    title: 'Margalla Charcoal Zip Hoodie',
    slug: 'margalla-charcoal-zip-hoodie',
    subtitle: 'Mineral-washed 500 GSM full-zip fleece',
    price: 110,
    originalPrice: 135,
    category: 'hoodie',
    subcategory: 'zip_up',
    badge: 'Bestseller',
    description:
      'Dual-slider YKK gunmetal full-zip hoodie engineered for effortless layering across Islamabad evenings. Mineral-washed charcoal cotton with deep welt pockets.',
    fabricDetails: [
      '500 GSM mineral-washed loopback cotton',
      'Heavy-gauge YKK two-way metal zipper',
      'Double-stitched gusset side panels',
    ],
    features: [
      'Two-way gunmetal front zip for custom styling',
      'Deep twin front handwarmer pockets',
      'Structured double hood without drawcord clutter',
    ],
    weightGsm: 500,
    fit: 'Relaxed Fit',
    colors: [
      { name: 'Charcoal', hex: '#262930', bgClass: 'bg-[#262930]' },
      { name: 'Onyx Black', hex: '#15181B', bgClass: 'bg-[#15181B]' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    image: '/images/products/pk-hoodie-charcoal.jpg',
    secondaryImage: '/images/products/pk-hoodie-bone.jpg',
    stock: 9,
    rating: 4.9,
    reviewsCount: 97,
  },
  {
    id: 'pw-04',
    title: 'Indus Heavy Loopback Pullover',
    slug: 'indus-heavy-loopback-pullover',
    subtitle: '480 GSM brushed winter street hoodie',
    price: 92,
    category: 'hoodie',
    subcategory: 'pullover',
    badge: 'Low stock',
    description:
      'Everyday heavyweight pullover tailored for crisp mornings and late-night studio sessions. Dense 480 GSM cotton with subtle tonal seamwork.',
    fabricDetails: ['480 GSM brushed-back organic cotton', 'Anti-pilling tight outer weave'],
    features: ['Wide ribbed cuffs', 'Hidden card sleeve inside kangaroo pocket'],
    weightGsm: 480,
    fit: 'Boxy Oversized',
    colors: [
      { name: 'Onyx Black', hex: '#15181B', bgClass: 'bg-[#15181B]' },
      { name: 'Bone White', hex: '#DEDBD2', bgClass: 'bg-[#DEDBD2]' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/products/pk-hoodie-onyx.jpg',
    secondaryImage: '/images/products/pk-hoodie-bone.jpg',
    stock: 5,
    rating: 4.86,
    reviewsCount: 64,
  },

  // === JACKETS (4) ===
  {
    id: 'pw-05',
    title: 'Cyber-Spec Modular Jacket',
    slug: 'cyber-spec-modular-jacket',
    subtitle: '3-layer DWR tactical weatherproof shell',
    price: 185,
    originalPrice: 220,
    category: 'jacket',
    subcategory: 'techwear',
    badge: 'Limited run',
    description:
      'Storm-grade modular tactical shell engineered with waterproof 3-layer breathable nylon membrane (20,000 mm hydrostatic head). Features YKK Aquaguard taped zippers and ergonomic articulated sleeves.',
    fabricDetails: [
      '20,000 mm waterproof / 15,000 g/m² breathable 3-layer shell',
      '100% thermo-welded taped interior seams',
      'C0 PFC-free eco DWR outer finish',
    ],
    features: [
      'YKK AquaGuard® water-sealed front & chest zippers',
      'Underarm laser-perforated ventilation panels',
      'Articulated storm hood with rear cinch cord',
    ],
    weightGsm: 310,
    fit: 'Ergonomic Techwear',
    colors: [
      { name: 'Stealth Black', hex: '#15181B', bgClass: 'bg-[#15181B]' },
      { name: 'Slate Grey', hex: '#4B5563', bgClass: 'bg-slate-600' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    image: '/images/products/pk-jacket-tactical.jpg',
    secondaryImage: '/images/products/pk-jacket-bomber.jpg',
    stock: 7,
    rating: 4.98,
    reviewsCount: 92,
    isFeatured: true,
    reviews: [
      {
        id: 'rev-3',
        author: 'Bilal H.',
        rating: 5,
        date: '3 days ago',
        comment: 'Tested through heavy monsoon rain in Islamabad. Bone dry inside and looks sharp.',
        verified: true,
        fitFeedback: 'True to Size',
      },
    ],
  },
  {
    id: 'pw-06',
    title: 'Karakoram Arctic Puffer',
    slug: 'karakoram-arctic-puffer',
    subtitle: '700-fill thermal down alternative baffle',
    price: 168,
    originalPrice: 210,
    category: 'jacket',
    subcategory: 'puffer',
    badge: 'Bestseller',
    description:
      'Sub-zero insulated technical puffer engineered with windproof ripstop outer shell and recycled 700-fill thermal baffling for northern Pakistan winters.',
    fabricDetails: [
      'Windproof micro-ripstop matte nylon shell',
      'Recycled 700-fill synthetic down insulation',
      'Brushed micro-fleece collar lining',
    ],
    features: [
      'High-stand storm collar blocks freezing gusts',
      'Internal insulated zip pocket for electronics',
      'Elasticated storm cuffs with adjustable hem cinch',
    ],
    weightGsm: 440,
    fit: 'Boxy Oversized',
    colors: [
      { name: 'Obsidian Olive', hex: '#1F2421', bgClass: 'bg-[#1F2421]' },
      { name: 'Onyx Black', hex: '#15181B', bgClass: 'bg-[#15181B]' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    image: '/images/products/pk-jacket-puffer.jpg',
    secondaryImage: '/images/products/pk-jacket-tactical.jpg',
    stock: 11,
    rating: 4.91,
    reviewsCount: 76,
    isFeatured: true,
  },
  {
    id: 'pw-07',
    title: 'Retro-Velocity Heavy Bomber',
    slug: 'retro-velocity-heavy-bomber',
    subtitle: 'Flight satin shell with orange safety lining',
    price: 155,
    originalPrice: 185,
    category: 'jacket',
    subcategory: 'bomber',
    badge: 'New drop',
    description:
      'Classic MA-1 aviation silhouette updated with water-repellent heavy flight satin, quilted flight-orange interior lining, and utility sleeve pocket.',
    fabricDetails: [
      'High-density ballistic flight satin nylon',
      'Quilted contrast safety-orange thermal lining',
      'Heavy-gauge 2x2 knit collar & cuffs',
    ],
    features: [
      'Iconic zip sleeve utility pocket',
      'Wind-resistant storm flap behind main zipper',
      'Cropped boxy streetwear proportions',
    ],
    weightGsm: 380,
    fit: 'Boxy Oversized',
    colors: [
      { name: 'Tactical Olive', hex: '#3D4435', bgClass: 'bg-[#3D4435]' },
      { name: 'Onyx Black', hex: '#15181B', bgClass: 'bg-[#15181B]' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    image: '/images/products/pk-jacket-bomber.jpg',
    secondaryImage: '/images/products/pk-jacket-puffer.jpg',
    stock: 12,
    rating: 4.89,
    reviewsCount: 83,
  },
  {
    id: 'pw-08',
    title: 'Khyber Ripstop Windbreaker',
    slug: 'khyber-ripstop-windbreaker',
    subtitle: 'Ultralight packable weatherproof shell',
    price: 120,
    category: 'jacket',
    subcategory: 'windbreaker',
    badge: 'New drop',
    description:
      'Featherweight grid-ripstop outer shell built for transitional weather, coastal winds in Karachi, and effortless everyday layering.',
    fabricDetails: ['High-tenacity micro-grid nylon ripstop', 'DWR rain-shedding coating'],
    features: ['Packs into chest pocket', 'Underarm mesh gussets'],
    weightGsm: 185,
    fit: 'Athletic Regular',
    colors: [
      { name: 'Stealth Black', hex: '#15181B', bgClass: 'bg-[#15181B]' },
      { name: 'Olive', hex: '#3D4435', bgClass: 'bg-[#3D4435]' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/products/pk-jacket-tactical.jpg',
    secondaryImage: '/images/products/pk-jacket-bomber.jpg',
    stock: 16,
    rating: 4.85,
    reviewsCount: 49,
  },

  // === CARGOS & JOGGERS (3) ===
  {
    id: 'pw-09',
    title: 'Clifton Tactical Cargo Pants',
    slug: 'clifton-tactical-cargo-pants',
    subtitle: '360 GSM stretch cotton twill · 6-pocket',
    price: 88,
    originalPrice: 110,
    category: 'cargo',
    subcategory: 'cargo_pant',
    badge: 'Bestseller',
    description:
      'Engineered for all-day movement with articulated knee darts, 6 expandable utility pockets, and adjustable ankle toggle cuffs.',
    fabricDetails: [
      '360 GSM heavyweight brushed cotton-elastane twill',
      'Bar-tacked stress points on cargo flaps',
      'Relaxed tapered leg with cinch cords',
    ],
    features: [
      'Concealed magnetic snap cargo pockets',
      'Articulated knee pleats for unrestricted stride',
      'Internal waist drawcord with belt loops',
    ],
    weightGsm: 360,
    fit: 'Relaxed Fit',
    colors: [
      { name: 'Onyx Black', hex: '#15181B', bgClass: 'bg-[#15181B]' },
      { name: 'Olive Grey', hex: '#4B5340', bgClass: 'bg-[#4B5340]' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    image: '/images/products/pk-cargo-black.jpg',
    secondaryImage: '/images/products/pk-cargo-olive.jpg',
    stock: 20,
    rating: 4.94,
    reviewsCount: 138,
    isFeatured: true,
    reviews: [
      {
        id: 'rev-4',
        author: 'Hamza S.',
        rating: 5,
        date: '4 days ago',
        comment:
          'Best cargo fit I own. Heavy twill fabric drapes cleanly over sneakers and pockets hold my phone securely.',
        verified: true,
        fitFeedback: 'True to Size',
      },
    ],
  },
  {
    id: 'pw-10',
    title: 'Gulberg Utility Wide Cargo',
    slug: 'gulberg-utility-wide-cargo',
    subtitle: 'Olive-grey heavyweight wide-leg twill',
    price: 94,
    category: 'cargo',
    subcategory: 'cargo_pant',
    badge: 'New drop',
    description:
      'Contemporary wide-leg utility silhouette crafted in structured olive-grey twill. Clean pleated drape pairs effortlessly with boxy hoodies and cropped jackets.',
    fabricDetails: [
      '350 GSM enzyme-washed cotton canvas twill',
      'Double-stitched gusseted cargo pockets',
    ],
    features: [
      'Wide architectural leg opening with toggle cinch',
      'Deep rear welt pockets with snap closure',
    ],
    weightGsm: 350,
    fit: 'Boxy Oversized',
    colors: [
      { name: 'Olive Grey', hex: '#4B5340', bgClass: 'bg-[#4B5340]' },
      { name: 'Onyx Black', hex: '#15181B', bgClass: 'bg-[#15181B]' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/products/pk-cargo-olive.jpg',
    secondaryImage: '/images/products/pk-cargo-black.jpg',
    stock: 15,
    rating: 4.88,
    reviewsCount: 62,
  },
  {
    id: 'pw-11',
    title: 'Nomad Ripstop Parachute Pant',
    slug: 'nomad-ripstop-parachute-pant',
    subtitle: 'Breathable technical nylon-cotton blend',
    price: 82,
    category: 'cargo',
    subcategory: 'cargo_pant',
    badge: 'Limited run',
    description:
      'Lightweight parachute-cut street trousers built for warm Pakistani summers without sacrificing tactical pocket storage.',
    fabricDetails: ['240 GSM nylon-cotton ripstop weave', 'Quick-dry matte finish'],
    features: ['Elasticated comfort waistband', 'Bungee ankle adjusters'],
    weightGsm: 240,
    fit: 'Boxy Oversized',
    colors: [
      { name: 'Onyx Black', hex: '#15181B', bgClass: 'bg-[#15181B]' },
      { name: 'Olive Grey', hex: '#4B5340', bgClass: 'bg-[#4B5340]' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/products/pk-cargo-black.jpg',
    secondaryImage: '/images/products/pk-cargo-olive.jpg',
    stock: 10,
    rating: 4.84,
    reviewsCount: 41,
  },

  // === OVERSIZED TEES (3) ===
  {
    id: 'pw-12',
    title: 'Obsidian 320 GSM Boxy Tee',
    slug: 'obsidian-320-gsm-boxy-tee',
    subtitle: 'Heavyweight combed cotton jersey',
    price: 46,
    originalPrice: 58,
    category: 'tee',
    subcategory: 'oversized_tee',
    badge: 'Bestseller',
    description:
      'Not your average t-shirt. Milled from 320 GSM heavyweight combed Pakistani cotton with a thick 1.2-inch mock-rib collar that never stretches out.',
    fabricDetails: [
      '320 GSM 100% combed organic Pakistani cotton',
      'Thick 1.2-inch high-density ribbed crew collar',
      'Pre-shrunk enzyme wash for smooth hand feel',
    ],
    features: [
      'Dropped shoulder boxy streetwear cut',
      'Collar retains crisp shape after 50+ washes',
      'Breathable open-knit jersey structure',
    ],
    weightGsm: 320,
    fit: 'Boxy Oversized',
    colors: [
      { name: 'Obsidian Black', hex: '#15181B', bgClass: 'bg-[#15181B]' },
      { name: 'Desert Sand', hex: '#D6CFC2', bgClass: 'bg-[#D6CFC2]' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    image: '/images/products/pk-tee-obsidian.jpg',
    secondaryImage: '/images/products/pk-tee-sand.jpg',
    stock: 32,
    rating: 4.96,
    reviewsCount: 215,
    isFeatured: true,
    reviews: [
      {
        id: 'rev-5',
        author: 'Saad A.',
        rating: 5,
        date: '1 day ago',
        comment:
          '320 GSM cotton feels premium and holds a boxy shape even in Karachi humidity. Ordered 3 more colors.',
        verified: true,
        fitFeedback: 'Oversized',
      },
    ],
  },
  {
    id: 'pw-13',
    title: 'Thar Sand Drop-Shoulder Tee',
    slug: 'thar-sand-drop-shoulder-tee',
    subtitle: '320 GSM desert-sand heavyweight jersey',
    price: 46,
    category: 'tee',
    subcategory: 'oversized_tee',
    badge: 'New drop',
    description:
      'Sun-washed desert sand heavyweight tee engineered for clean everyday layering under open shells or solo summer fits.',
    fabricDetails: [
      '320 GSM single-jersey organic cotton',
      'Reinforced tonal shoulder-to-shoulder tape',
    ],
    features: ['Boxy cropped drape', 'Thick non-bacon rib neckline'],
    weightGsm: 320,
    fit: 'Boxy Oversized',
    colors: [
      { name: 'Desert Sand', hex: '#D6CFC2', bgClass: 'bg-[#D6CFC2]' },
      { name: 'Obsidian Black', hex: '#15181B', bgClass: 'bg-[#15181B]' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    image: '/images/products/pk-tee-sand.jpg',
    secondaryImage: '/images/products/pk-tee-obsidian.jpg',
    stock: 25,
    rating: 4.92,
    reviewsCount: 109,
  },
  {
    id: 'pw-14',
    title: 'Monolith 340 GSM Heavy Tee',
    slug: 'monolith-340-gsm-heavy-tee',
    subtitle: 'Ultra-dense architectural street jersey',
    price: 52,
    category: 'tee',
    subcategory: 'oversized_tee',
    badge: 'Low stock',
    description:
      'Our heaviest jersey tee at 340 GSM, offering jacket-like structure with crisp elbow-length sleeves and clean minimal finishing.',
    fabricDetails: ['340 GSM double-mercerized heavy cotton', 'Zero-twist yarn finish'],
    features: ['Elbow-length dropped sleeves', 'Split side-hem vents'],
    weightGsm: 340,
    fit: 'Boxy Oversized',
    colors: [{ name: 'Obsidian Black', hex: '#15181B', bgClass: 'bg-[#15181B]' }],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/products/pk-tee-obsidian.jpg',
    secondaryImage: '/images/products/pk-tee-sand.jpg',
    stock: 6,
    rating: 4.89,
    reviewsCount: 54,
  },

  // === CAPS & BAGS / ACCESSORIES (2) ===
  {
    id: 'pw-15',
    title: 'Stealth 6-Panel Tactical Cap',
    slug: 'stealth-6-panel-tactical-cap',
    subtitle: 'Water-repellent Cordura® matte shell',
    price: 38,
    category: 'accessories',
    subcategory: 'headwear',
    badge: 'New drop',
    description:
      'Low-profile 6-panel cap crafted from water-repellent matte Cordura® nylon with micro-perforated side panels and Fidlock-inspired quick strap.',
    fabricDetails: ['500D matte Cordura® nylon', 'Moisture-wicking interior sweatband'],
    features: ['Curved memory brim', 'One-hand rear strap adjustment'],
    weightGsm: 280,
    fit: 'Athletic Regular',
    colors: [{ name: 'Stealth Black', hex: '#15181B', bgClass: 'bg-[#15181B]' }],
    sizes: ['M', 'L'],
    image: '/images/products/pk-cap-crossbody.jpg',
    secondaryImage: '/images/products/pk-jacket-tactical.jpg',
    stock: 28,
    rating: 4.9,
    reviewsCount: 67,
  },
  {
    id: 'pw-16',
    title: 'Pulse Modular Crossbody Sling',
    slug: 'pulse-modular-crossbody-sling',
    subtitle: 'Weatherproof ballistic sling · YKK AquaGuard®',
    price: 68,
    originalPrice: 85,
    category: 'accessories',
    subcategory: 'bag',
    badge: 'Bestseller',
    description:
      'Compact 4L urban crossbody engineered with ballistic 1000D nylon, waterproof YKK AquaGuard® zippers, and magnetic quick-release buckle.',
    fabricDetails: [
      '1000D water-resistant ballistic nylon',
      'YKK AquaGuard® sealed compartments',
      'Padded ripstop tablet/phone sleeve',
    ],
    features: [
      'Magnetic quick-release shoulder strap',
      'Hidden rear anti-theft passport pocket',
      'Internal key tether & organizer mesh',
    ],
    weightGsm: 420,
    fit: 'Ergonomic Techwear',
    colors: [{ name: 'Stealth Black', hex: '#15181B', bgClass: 'bg-[#15181B]' }],
    sizes: ['M', 'L'],
    image: '/images/products/pk-cap-crossbody.jpg',
    secondaryImage: '/images/products/pk-cargo-black.jpg',
    stock: 19,
    rating: 4.93,
    reviewsCount: 88,
  },
];

export interface ProductCategory {
  id: string;
  label: string;
  description?: string;
  badge?: string;
  status?: 'active' | 'hidden';
}

export const INITIAL_CATEGORIES: ProductCategory[] = [
  {
    id: 'all',
    label: 'All',
    description: 'Complete PulseWear Pakistani streetwear collection',
    status: 'active',
  },
  {
    id: 'hoodie',
    label: 'Hoodies',
    description: '500 GSM loopback French terry oversized hoodies',
    badge: '500 GSM',
    status: 'active',
  },
  {
    id: 'jacket',
    label: 'Jackets',
    description: '20,000 MM hydrostatic weatherproof technical outerwear',
    badge: '20K Waterproof',
    status: 'active',
  },
  {
    id: 'cargo',
    label: 'Cargos',
    description: 'Heavyweight 360 GSM tactical twill & utility trousers',
    badge: 'Heavy Twill',
    status: 'active',
  },
  {
    id: 'tee',
    label: 'Oversized Tees',
    description: '320 GSM combed organic cotton boxy streetwear tees',
    badge: '320 GSM',
    status: 'active',
  },
  {
    id: 'accessories',
    label: 'Caps & Bags',
    description: 'Waterproof Cordura® headwear & modular crossbody slings',
    badge: 'Drop 26',
    status: 'active',
  },
  {
    id: 'bestseller',
    label: 'Best sellers',
    description: 'Top community favorites and highest rated garments',
    badge: 'Top Rated',
    status: 'active',
  },
  {
    id: 'new',
    label: 'New drops',
    description: 'Fresh seasonal drops and limited archival releases',
    badge: 'New Drop',
    status: 'active',
  },
];

export const CATEGORIES = INITIAL_CATEGORIES;

export const CATEGORIES_STORAGE_KEY = 'pulsewear_custom_categories';

export function getStoredCategories(): ProductCategory[] {
  if (typeof window === 'undefined') return INITIAL_CATEGORIES;
  try {
    const raw = localStorage.getItem(CATEGORIES_STORAGE_KEY);
    if (!raw) return INITIAL_CATEGORIES;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // fallback
  }
  return INITIAL_CATEGORIES;
}

export function saveStoredCategories(categories: ProductCategory[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(categories));
    window.dispatchEvent(new Event('pulsewear-categories-updated'));
  } catch {
    // fallback
  }
}

export const SIZE_CHART = [
  { size: 'S', chestCm: 112, lengthCm: 68, sleeveCm: 61, recommendedHeight: '160 - 172 cm' },
  { size: 'M', chestCm: 118, lengthCm: 71, sleeveCm: 63, recommendedHeight: '170 - 178 cm' },
  { size: 'L', chestCm: 124, lengthCm: 74, sleeveCm: 65, recommendedHeight: '176 - 185 cm' },
  { size: 'XL', chestCm: 130, lengthCm: 77, sleeveCm: 67, recommendedHeight: '182 - 192 cm' },
  { size: 'XXL', chestCm: 136, lengthCm: 80, sleeveCm: 69, recommendedHeight: '190+ cm' },
];
