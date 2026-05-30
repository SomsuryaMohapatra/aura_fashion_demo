/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

// Premium Brand logos & details
export const BRANDS = [
  {
    id: "1",
    name: "ALEXANDER BLACK",
    logoUrl: "ALEXANDER BLACK",
    description: "Avant-garde luxury tailoring tailored in Milan"
  },
  {
    id: "2",
    name: "AURA DESIGN",
    logoUrl: "AURA DESIGN",
    description: "Sleek, minimalist conscious essentials"
  },
  {
    id: "3",
    name: "MAISON REVEL",
    logoUrl: "MAISON REVEL",
    description: "High couture parisian casual-chic collections"
  },
  {
    id: "4",
    name: "STREET WEAVE",
    logoUrl: "STREET WEAVE",
    description: "Premium Tokyo streetwear styled for the future"
  },
  {
    id: "5",
    name: "PARIS COUTURE",
    logoUrl: "PARIS COUTURE",
    description: "Finest hand-loomed luxury woolen garments"
  },
  {
    id: "6",
    name: "VALENCIA WEAVE",
    logoUrl: "VALENCIA WEAVE",
    description: "Bespoke linen styles drafted in Mediterranean Spain"
  }
];

// Rich, descriptive editorial Categories
export const CATEGORIES = [
  {
    id: "cat-women",
    name: "Women",
    tagline: "Ethereal Silhouettes",
    imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=600",
    itemCount: "4,680+ Pieces",
    colorTheme: "from-pink-50 to-orange-50/40"
  },
  {
    id: "cat-men",
    name: "Men",
    tagline: "A Minimalist Selection",
    imageUrl: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=600",
    itemCount: "120+ Capsule Items",
    colorTheme: "from-slate-100 to-zinc-50"
  }
];

// Curated Hero Section slides
export const HERO_SLIDES = [
  {
    id: "hero-1",
    subtitle: "THE EDITORIAL SERIES",
    title: "Summer Solstice",
    description: "Flowing fabrics, raw linens, and structural draping designed to exist in absolute harmony with sun-drenched horizons.",
    imageUrl: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1600",
    ctaMen: "Shop Selected Pieces",
    ctaWomen: "Shop Women's Edition",
    highlightText: "LTD COUTURE"
  },
  {
    id: "hero-2",
    subtitle: "NEO-STREET REVIVAL",
    title: "Tokyo Shadows",
    description: "Deconstructed knitwear, technical windproof weaves, and structural modular padding tailored for tomorrow's megalopolis.",
    imageUrl: "https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&q=80&w=1600",
    ctaMen: "Shop Streetwear Edits",
    ctaWomen: "Shop Streetwear Women",
    highlightText: "AUTUMN PREVIEW"
  },
  {
    id: "hero-3",
    subtitle: "THE ARCHIVAL COLLECTION",
    title: "Ivory Cashmere",
    description: "Premium double-faced cashmere and hand-woven wool jackets crafted to protect with featherlight tenderness.",
    imageUrl: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=1600",
    ctaMen: "Shop Selected Pieces",
    ctaWomen: "Shop Cashmere Edits",
    highlightText: "PURE CASHMERE"
  }
];

// Rich Premium Product Catalogue, with image hover swap options.
export const PRODUCTS = [
  {
    id: "p-1",
    name: "Linen Trench Overcoat",
    subtitle: "Sand Stone / Hand Loomed French Linen",
    price: 12499,
    originalPrice: 18999,
    discount: 34,
    rating: 4.8,
    reviewCount: 124,
    category: "Women",
    imageUrl: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&q=80&w=600",
    hoverImageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600",
    isNew: true,
    isFeatured: true,
    badge: "EDITORIAL SELECTION",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Oat Sand", hex: "#e4d9c7" },
      { name: "Charcoal Black", hex: "#1c1c1c" }
    ],
    description: "Crafted specifically for the hot seasonal transitions, this premium lightweight linen trench coat is sourced from hand-harvested French flax. Designed with relaxed shoulders and an adjustable double-breasted tie belt.",
    highlights: [
      "100% Organic certified linen",
      "Hand-sewn horn buttons",
      "Sartorial interior pipeline lining",
      "Breathable moisture-wicking weave"
    ]
  },
  {
    id: "p-2",
    name: "Architectural Wool Suit Jacket",
    subtitle: "Slate Black / Super 120s Italian Knit",
    price: 18990,
    originalPrice: 24900,
    discount: 24,
    rating: 4.9,
    reviewCount: 88,
    category: "Men",
    imageUrl: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=600",
    hoverImageUrl: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&q=80&w=600",
    isTrending: true,
    isFeatured: true,
    badge: "MILAN WORKSHOP CAPSULE",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Slate Black", hex: "#1d1f21" },
      { name: "Navy Twill", hex: "#1f2d40" }
    ],
    description: "A masterclass in modern sartorial architecture. Structured padding creates an empowering shoulder silhouette, countered with premium Super 120s virgin wool that natural repels creases and handles dynamic action with extreme grace.",
    highlights: [
      "Super 120s virgin Italian merino wool",
      "Satin shawl lapels",
      "Concealed dynamic double venting",
      "Wrinkle-resistant travel fabric"
    ]
  },
  {
    id: "p-3",
    name: "Classic Bouclé Tweed Blazer",
    subtitle: "Ivory Pearl / Hand-woven French Bouclé",
    price: 17499,
    originalPrice: 24990,
    discount: 30,
    rating: 4.9,
    reviewCount: 96,
    category: "Women",
    imageUrl: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=600",
    hoverImageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600",
    isNew: true,
    badge: "DESCENT LUXE",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Ivory Pearl", hex: "#f9f6f0" },
      { name: "Paris Noir", hex: "#0a0a0b" }
    ],
    description: "An incredibly elegant, tailored double-breasted tweed blazer featuring authentic silk-braid trimmings and hand-melted pearl buttons. Perfect structure paired with luxurious warmth.",
    highlights: [
      "Authentic French bouclé cotton-wool blend",
      "Full sandwashed pure silk interior lining",
      "Gilded button fastenings with pearl centerpieces",
      "Fitted structural tailoring with subtle shoulder pads"
    ]
  },
  {
    id: "p-4",
    name: "Knitted Organic Dress",
    subtitle: "Cream Ivory / Organic Ribbed Cotton",
    price: 8490,
    originalPrice: 12900,
    discount: 34,
    rating: 4.7,
    reviewCount: 156,
    category: "Women",
    imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=600",
    hoverImageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600",
    isTrending: true,
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Cream Ivory", hex: "#f3ede2" },
      { name: "Matcha Mist", hex: "#cfd2c1" }
    ],
    description: "An incredibly soft, form-flattering ribbed silhouette woven in certified dynamic organic cotton-silk. Designed with an elegant scoop back and modern subtle side-split for ease of luxury movement.",
    highlights: [
      "80% Organic cotton, 20% Mulberry silk",
      "Micro-ribbed body sculpting texture",
      "Eco friendly conscious pigment dyes",
      "Reinforced zero-stretch collar band hemline"
    ]
  },
  {
    id: "p-5",
    name: "Sartorial Cashmere Shearling Coat",
    subtitle: "Oat Beige / Organic Merino & Cashmere Weave",
    price: 24999,
    originalPrice: 32999,
    discount: 24,
    rating: 4.9,
    reviewCount: 78,
    category: "Women",
    imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=600",
    hoverImageUrl: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&q=80&w=600",
    isTrending: true,
    badge: "COUTURE LIMITED",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Oat Beige", hex: "#e5dccc" },
      { name: "Warm Taupe", hex: "#bcae9b" }
    ],
    description: "Our signature winter protection layer, blending 70% premium organic cashmere and 30% ultra-soft merino shearling, designed to wrap around the feminine form with descent elegance.",
    highlights: [
      "Ultra-soft grade-A Italian cashmere blend",
      "Hand-trimmed reverse shearling lapels",
      "Signature belt closure with dynamic slide loops",
      "Concealed side hand pockets stitched with soft fleece lining"
    ]
  },
  {
    id: "p-6",
    name: "Subtle Linen Resort Trousers",
    subtitle: "Sand Beige / Premium Slub Linen Wear",
    price: 6499,
    originalPrice: 8999,
    discount: 27,
    rating: 4.8,
    reviewCount: 39,
    category: "Men",
    imageUrl: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=600",
    hoverImageUrl: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&q=80&w=600",
    isNew: true,
    badge: "CAPSULE SELECTION",
    sizes: ["30", "32", "34", "36"],
    colors: [
      { name: "Sand Beige", hex: "#e0d5c1" },
      { name: "Midnight Navy", hex: "#1d2a3a" }
    ],
    description: "Breathable sandwashed linen trousers crafted specifically for the hot seasonal transitions, featuring a comfortable semi-elasticated waist and clean classic straight fit.",
    highlights: [
      "100% Belgian-harvested flax linen",
      "Comfortable semi-elastic inner waist band",
      "Corozo nut button and durable zipper closure",
      "Classic modern straight leg drape"
    ]
  },
  {
    id: "p-7",
    name: "Silk-blend Pleated Midi Skirt",
    subtitle: "Champagne Gold / Satin Pleated Silk Blend",
    price: 9499,
    originalPrice: 13999,
    discount: 32,
    rating: 4.8,
    reviewCount: 81,
    category: "Women",
    imageUrl: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&q=80&w=600",
    hoverImageUrl: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=600",
    isNew: true,
    badge: "POETRY COLLECTION",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Champagne Gold", hex: "#f1e5d1" },
      { name: "Onyx Black", hex: "#1a1a1c" }
    ],
    description: "This silk-mix midi skirt features elegant heat-pressed micro pleating that expands gracefully with each stride. Extremely fluid and highly descent, styled to catch the wind.",
    highlights: [
      "Luxe silk and recycled satin blend of finest gauge",
      "Comfort elasticated flat waistband",
      "Subtle dynamic split detailing on outer seam",
      "High density permanent heat pleat retaining structure"
    ]
  },
  {
    id: "p-8",
    name: "Fine Ribbed Mockneck Knit Sweater",
    subtitle: "Sage Mist / Organic Alpaca-Cotton Yarn",
    price: 7999,
    originalPrice: 10999,
    discount: 27,
    rating: 4.9,
    reviewCount: 92,
    category: "Women",
    imageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600",
    hoverImageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=600",
    isFeatured: true,
    badge: "ORGANIC COTTON",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Sage Mist", hex: "#b4c3b1" },
      { name: "Cream Softness", hex: "#fcf9f2" }
    ],
    description: "Delightfully airy but substantial knit, spun with organic long-staple cotton and baby alpaca locks. High-descent mockneck trim and beautiful ribbed sleeve bands.",
    highlights: [
      "80% Organic Cotton, 20% Baby Alpaca yarn blend",
      "Intricate ribbed side panels that sculpt comfortably",
      "Classic high-descent elegant mockneck collar",
      "Hypoallergenic organic pigment dyes"
    ]
  },
  {
    id: "p-9",
    name: "Ethereal Silk Wrap Dress",
    subtitle: "Blossom Pink / Pure Mulberry Silk",
    price: 16499,
    originalPrice: 22999,
    discount: 28,
    rating: 4.9,
    reviewCount: 76,
    category: "Women",
    imageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600",
    hoverImageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=600",
    isNew: true,
    isFeatured: true,
    badge: "POETRY COLLECTION",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Blossom Pink", hex: "#fbcfe8" },
      { name: "Noir Onyx", hex: "#111827" }
    ],
    description: "Woven in finest mulberry silk with a delicate satin finish. This wrap dress features a dynamic asymmetrical hemline, standard hand-stitched piping, and adjustable tie waist detailing for custom comfort.",
    highlights: [
      "100% Woven Mulberry Silk with a premium sheen",
      "Asymmetrical fluid midi hemline",
      "Hypoallergenic natural breathable drape",
      "Internal tie anchors to hold custom wraps securely"
    ]
  },
  {
    id: "p-10",
    name: "Pleated Asphalt Co-ords Set",
    subtitle: "Asphalt Charcoal / Italian Micro-pleated Crepe",
    price: 14299,
    originalPrice: 19999,
    discount: 28,
    rating: 4.8,
    reviewCount: 94,
    category: "Women",
    imageUrl: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=600",
    hoverImageUrl: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&q=80&w=600",
    isTrending: true,
    isFeatured: true,
    badge: "ITALIAN PRESS",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Asphalt Charcoal", hex: "#374151" },
      { name: "Alabaster Mist", hex: "#f3f4f6" }
    ],
    description: "Impeccably pressed micro-crepe co-ord trousers and tunic set. Designed for a sharp, graphic profile that floats effortlessly, naturally resisting lines and traveling beautifully.",
    highlights: [
      "Permanent heat-set sharp micro-pleating",
      "Includes structured lightweight long tunic and wide-leg trousers",
      "Elasticated waistband for adaptive luxury fit",
      "Ultra-soft next-to-skin touch profile"
    ]
  },
  {
    id: "p-11",
    name: "Guipure Laced Mesh Blouse",
    subtitle: "Blanc Cloud / Hand-woven Artisanal Lace",
    price: 9499,
    originalPrice: 13999,
    discount: 32,
    rating: 4.7,
    reviewCount: 42,
    category: "Women",
    imageUrl: "https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&q=80&w=600",
    hoverImageUrl: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&q=80&w=600",
    isNew: true,
    badge: "ARTISANAL UNION",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Blanc Cloud", hex: "#f9fafb" },
      { name: "Oat Crepe", hex: "#f5ece1" }
    ],
    description: "An intricate guipure lace blouse stitched with sheer mesh panels. Perfect for hot sun-filled solstices, displaying a high-contrast vintage motif updated with standard geo-fitted neck bands.",
    highlights: [
      "Pretreated organic French-spun lace fibers",
      "Semi-sheer custom mesh lining segments",
      "Rear secure keyhole hook closure loop",
      "Preconditioned to protect against hand-wash shrinkage"
    ]
  },
  {
    id: "p-12",
    name: "Sculpted Linen Flare Trousers",
    subtitle: "Oat Slub / Breathable Structured Linen",
    price: 8999,
    originalPrice: 11999,
    discount: 25,
    rating: 4.8,
    reviewCount: 57,
    category: "Women",
    imageUrl: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=600",
    hoverImageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600",
    isTrending: true,
    badge: "FLAX PREMIUM",
    sizes: ["26", "28", "30", "32"],
    colors: [
      { name: "Oat Slub", hex: "#ebe0ce" },
      { name: "Deep Charcoal", hex: "#1f2937" }
    ],
    description: "Wide flaring trousers crafted with a beautiful heavy-weight linen slub that naturally drapes with substantial presence. Woven with double-reinforced flat seams and subtle tailoring.",
    highlights: [
      "Heavyweight Belgian-harvested flax slub linen",
      "Structured flaring line from mid-thigh down",
      "Concealed side-zipper detailing for a seamless drape",
      "Dual rear welt detailing accents"
    ]
  }
];

// Curated Lookbooks
export const LOOKBOOKS = [
  {
    id: "look-1",
    title: "Poetry of Void",
    subtitle: "THE ARCHIVAL ESSENTIALS",
    imageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1200",
    quote: "Simplicity is not about removing everything, it is about capturing the precise space where breathing happens.",
    designer: "Hana Takahashi, Chief Creative Partner",
    tags: ["Unisex Archival", "Hand Loomed", "Neutral Tones"]
  },
  {
    id: "look-2",
    title: "Conscious Rebellion",
    subtitle: "STREETWEAR CAPSULE Vol. IV",
    imageUrl: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1200",
    quote: "Standard luxury rules must die. The streets possess the true museum coordinates of modern style.",
    designer: "Marcus Reyes, Head of Street Lab",
    tags: ["Waterproof", "Modular Nylon", "Tokyo Streetwear"]
  }
];

// Elegant real testimonials
export const TESTIMONIALS = [
  {
    id: "r-1",
    name: "Ananya Deshmukh",
    role: "Visual Director, Elle & Vio",
    rating: 5,
    comment: "The French Linen Trench is an absolute masterpiece of geometry and textile weight. It flows with an airiness that I haven't seen in heritage brands costing five times the price. Aura's focus on premium delivery is magnificent.",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100",
    verified: true,
    date: "May 12, 2026"
  },
  {
    id: "r-2",
    name: "Rohan Malhotra",
    role: "Collector of Tailored Craft",
    rating: 5,
    comment: "Unbelievably impressed by the Architectural Wool Suit Jacket. Traditional sizing guides usually let me down, but the Super 120s virgin wool fits like bespoke Savile Row tailoring. Clean, structured shoulders that retain shape. Excellent work.",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100",
    verified: true,
    date: "April 28, 2026"
  },
  {
    id: "r-3",
    name: "Dr. Kiara Nair",
    role: "Aesthetic Atelier Curator",
    rating: 5,
    comment: "The Ethereal Silk Wrap Dress features a truly sublime, breathable weave of pure mulberry silk. It drapes so naturally and flows beautifully with absolute descent grace. Incredible attention to stitch and contour details.",
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100",
    verified: true,
    date: "May 20, 2026"
  }
];
