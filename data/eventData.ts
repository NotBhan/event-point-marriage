export interface PassTier {
  id: string;
  name: string;
  /** Short display label used in policy/disclosure copy. */
  shortLabel: string;
  price: number;
  originalPrice?: number;
  currency: string;
  priceDisplay: string;
  originalPriceDisplay?: string;
  discountBadge?: string;
  category: string;
  admitCount: number;
  description: string;
  badge?: string;
  features: string[];
  inclusions: string[];
  guestTiers?: Array<{ label: string; priceDisplay: string }>;
  menuSections?: Array<{
    title: string;
    subtitle: string;
    maxSelect: number;
    items: string[];
  }>;
}

export interface ExperienceOffering {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  highlights?: string[];
  type?: 'image' | 'purple';
}

export interface FestivalPillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface FestivalImageMetadata {
  src: string;
  alt: string;
  caption?: string;
  badge?: string;
}

export interface MandapItem {
  id: string;
  category: string;
  name: string;
  description: string;
  dimensions: string;
  image: string;
}

export interface DesignOption {
  id: string;
  name: string;
  description: string;
  image: string;
}

export interface MandapItem {
  id: string;
  category: string;
  name: string;
  description: string;
  dimensions: string;
  image: string;
  options: DesignOption[];
}

export interface StageItem {
  id: string;
  category: string;
  name: string;
  description: string;
  dimensions: string;
  image?: string;
  options: DesignOption[];
}

export interface EquipmentCategory {
  category: string;
  summary: string;
  items: string[];
}

export interface EventConfig {
  eventName: string;
  edition: string;
  year: string;
  tagline: string;
  heroSupportingText: string;
  organizer: {
    name: string;
    tagline: string;
  };
  business: {
    name: string;
    tradeName: string;
    legalName: string;
    individualName: string;
    constitution: string;
    proprietor: string;
    gstin: string;
    email: string;
    phone: string;
    address: {
      plot: string;
      street: string;
      area: string;
      city: string;
      state: string;
      pincode: string;
      display: string;
    };
  };
  
  dateDisplay: string;
  timeDisplay: string;
  venueDisplay: string;
  cityDisplay: string;

  dates: {
    display: string;
    note: string;
  };
  timing: {
    display: string;
    note: string;
  };
  venue: {
    name: string;
    city: string;
    addressNote: string;
  };

  ctas: {
    primary: string;
    secondary: string;
    contact: string;
  };

  about: {
    storyLead: string;
    storyParagraph1: string;
    storyParagraph2: string;
    pillars: FestivalPillar[];
  };

  experiences: ExperienceOffering[];
  passes: PassTier[];

  mandaps: MandapItem[];
  stages: StageItem[];
  equipment: EquipmentCategory[];

  gallery: {
    crowdCelebration: FestivalImageMetadata;
    dandiyaAction: FestivalImageMetadata;
    liveDholMaster: FestivalImageMetadata;
    garbaDancers: FestivalImageMetadata;
    festivalVenueAmbiance: FestivalImageMetadata;
    festivalFood: FestivalImageMetadata;
  };

  contact: {
    enquiryEmail: string;
    alternateEmail: string;
    helplineNumber: string;
    phoneNumbers: string[];
    officeLocation: string;
    note: string;
  };

  contacts: {
    phones: string[];
    emails: string[];
  };

  socialLinks: Array<{ label: string; href: string }>;
}

/**
 * Centralized Marriage Planning Data Store — Event Point Ranchi
 * Catering packages cloned verbatim from https://event-point-ranchi.vercel.app/catering
 */
export const eventData: EventConfig = {
  eventName: "EVENT POINT RANCHI",
  edition: "MANDAP · STAGE · EQUIPMENT",
  year: "2026",
  tagline: "Create the Wedding Setup You've Always Imagined.",
  heroSupportingText: "Mandaps, stage designs, furniture and event equipment — planned and delivered by one Ranchi team.",
  organizer: {
    name: "EVENT POINT RANCHI",
    tagline: "Mandap · Stage · Equipment — Wedding planning across Ranchi & Jharkhand",
  },
  business: {
    name: "EVENT POINT RANCHI",
    tradeName: "EVENT POINT RANCHI",
    legalName: "EVENT POINT RANCHI",
    individualName: "EVENT POINT RANCHI",
    constitution: "Wedding & Event Planning Studio",
    proprietor: "EVENT POINT RANCHI",
    gstin: "20ARLPV7298K1ZZ",
    email: "info@eventpointranchi.com",
    phone: "+91 98765 43210",
    address: {
      plot: "Main Road",
      street: "Main Road",
      area: "Ranchi",
      city: "Ranchi",
      state: "Jharkhand",
      pincode: "834001",
      display: "Event Point, Main Road, Ranchi, Jharkhand 834001, India",
    },
  },

  dateDisplay: "DAILY 9:00 – 21:00",
  timeDisplay: "SITE VISITS 10:00 – 19:00",
  venueDisplay: "RANCHI & JHARKHAND",
  cityDisplay: "RANCHI, JHARKHAND",

  dates: {
    display: "Studio hours: Daily 9:00 – 21:00",
    note: "Site visits: Daily 10:00 – 19:00",
  },
  timing: {
    display: "Daily 10:00 – 19:00",
    note: "Event Point, Main Road, Ranchi, Jharkhand 834001, India",
  },
  venue: {
    name: "Event Point, Main Road, Ranchi, Jharkhand 834001, India",
    city: "Ranchi, Jharkhand",
    addressNote: "Wedding planning across Ranchi & Jharkhand",
  },

  ctas: {
    primary: "PLAN YOUR EVENT",
    secondary: "EXPLORE MANDAPS",
    contact: "GET IN TOUCH",
  },

  about: {
    storyLead: "Crafting timeless Indian weddings with heritage mandap artistry, curated royal feasts, and end-to-end execution across Ranchi.",
    storyParagraph1:
      "Event Point is Ranchi's trusted marriage planning partner, bringing together bespoke mandap design, grand reception stages, lighting, hospitality, and royal catering under one roof.",
    storyParagraph2:
      "From intimate family ceremonies to multi-day grand celebrations, our dedicated planners handle every ritual, decor detail, and dining course so your family can celebrate every moment stress-free.",
    pillars: [
      {
        id: "mandap-decor",
        title: "BESPOKE MANDAP & STAGE DECOR",
        subtitle: "Royal Architecture",
        description: "Handcrafted floral domes, carved Rajputana pillars, and grand reception backdrops tailored to your wedding theme.",
      },
      {
        id: "royal-catering",
        title: "ROYAL FEASTS & CATERING",
        subtitle: "Exclusive Kitchen",
        description: "Multi-cuisine wedding banquets, live chaat and kebab counters, and traditional dessert boutiques curated for every guest count.",
      },
      {
        id: "guest-hospitality",
        title: "GUEST HOSPITALITY & LOGISTICS",
        subtitle: "Seamless Coordination",
        description: "End-to-end vendor management, seating layouts, lighting design, and dedicated on-site coordination from Haldi to Vidaai.",
      },
      {
        id: "complete-rituals",
        title: "HALDI, MEHENDI & SANGEET",
        subtitle: "Every Ceremony",
        description: "Distinctive thematic setups, sound, lighting, and ceremonial arrangements for every pre-wedding and wedding function.",
      },
    ],
  },

  experiences: [
    {
      id: "mandap-design",
      number: "01",
      type: "image",
      title: "MANDAP & CEREMONY DESIGN",
      tagline: "Sacred Spaces Crafted With Heritage Artistry",
      description:
        "From floating floral domes to traditional carved temple pillars, we design sacred wedding mandaps that anchor your pheras in timeless elegance.",
      highlights: [
        "Custom Floral & Carved Mandaps",
        "Varmala & Reception Stages",
        "Themed Haldi & Mehendi Pavilions",
      ],
    },
    {
      id: "royal-catering",
      number: "02",
      type: "purple",
      title: "ROYAL FEASTS & CATERING",
      tagline: "Curated Culinary Experiences in Ranchi",
      description:
        "Choose from our Silver, Gold, and Platinum wedding catering menus featuring live kebab stations, multi-cuisine main courses, and dessert boutiques.",
      highlights: [
        "Silver, Gold & Platinum Menus",
        "Live Chaat, Grill & Dessert Counters",
        "Dedicated Service Brigade",
      ],
    },
    {
      id: "lighting-furniture",
      number: "03",
      type: "image",
      title: "LIGHTING, SEATING & FURNITURE",
      tagline: "Ambient Illumination & Lounge Layouts",
      description:
        "Warm chandeliers, fairy-light canopies, VIP lounge sofas, and banquet seating engineered for comfort and photogenic grandeur.",
      highlights: [
        "Architectural & Floral Lighting",
        "Royal Sofa & Lounge Seating",
        "Complete Banquet Furniture",
      ],
    },
    {
      id: "end-to-end-planning",
      number: "04",
      type: "purple",
      title: "COMPLETE WEDDING COORDINATION",
      tagline: "One Dedicated Team From First Consultation to Vidaai",
      description:
        "We coordinate timelines, vendor schedules, ceremony setups, and guest hospitality so families enjoy every ritual without operational stress.",
      highlights: [
        "Dedicated Wedding Coordinator",
        "Timeline & Ritual Management",
        "On-Site Supervision Across Ranchi",
      ],
    },
  ],

  // Exact static catering packages cloned from https://event-point-ranchi.vercel.app/catering
  passes: [
    {
      id: "regal-silver-spread",
      name: "Regal Celebration Spread (Silver Menu)",
      shortLabel: "Silver Menu",
      price: 1150,
      currency: "₹",
      priceDisplay: "₹1,150",
      category: "Per Plate",
      admitCount: 1,
      description: "Classic banquet buffet with welcome drinks, appetizers, a multi-cuisine main course and traditional sweets.",
      badge: "Best Value",
      features: [
        "Welcome Drinks",
        "Veg & Non-Veg Mains",
        "Traditional Sweets",
        "Professional Service",
        "Banquet Buffet",
      ],
      inclusions: [
        "Welcome Drinks",
        "Veg & Non-Veg Mains",
        "Traditional Sweets",
        "Professional Service",
        "Banquet Buffet",
      ],
      guestTiers: [
        { label: "100 guests", priceDisplay: "₹1,150" },
        { label: "250 guests", priceDisplay: "₹1,050" },
        { label: "500 guests", priceDisplay: "₹950" },
      ],
      menuSections: [
        {
          title: "Appetizers & Starters",
          subtitle: "Live Kebabs & Bites",
          maxSelect: 3,
          items: ["Paneer Tikka Angara", "Dahi Ke Kebab", "Tandoori Broccoli", "Corn & Cheese Croquettes"],
        },
        {
          title: "Royal Main Course",
          subtitle: "Curries & Breads",
          maxSelect: 4,
          items: ["Paneer Lababdar", "Dal Makhani Bukhara", "Kashmiri Dum Pulao", "Subz Biryani", "Butter Naan"],
        },
        {
          title: "Dessert Boutique",
          subtitle: "Sweet Delights",
          maxSelect: 2,
          items: ["Shahi Tukda with Rabri", "Kesari Jalebi Live Counter", "Gulab Jamun"],
        },
        {
          title: "Live Counters",
          subtitle: "Chaat & Grill",
          maxSelect: 2,
          items: ["Pani Puri Station", "Tandoori Grill Counter", "Pasta Live Counter"],
        },
      ],
    },
    {
      id: "grand-imperial-gold",
      name: "Grand Imperial Buffet (Gold Menu)",
      shortLabel: "Gold Menu",
      price: 1450,
      currency: "₹",
      priceDisplay: "₹1,450",
      category: "Per Plate",
      admitCount: 1,
      description: "Five-course spread spanning Mughlai, Pan-Asian, Continental and traditional Indian live counters.",
      badge: "Most Popular",
      features: [
        "5-Course Buffet",
        "Multi-Cuisine Counters",
        "Welcome Drinks",
        "Live Desserts",
        "Multi-Cuisine",
        "Live Grill",
      ],
      inclusions: [
        "5-Course Buffet",
        "Multi-Cuisine Counters",
        "Welcome Drinks",
        "Live Desserts",
        "Multi-Cuisine",
        "Live Grill",
      ],
      guestTiers: [
        { label: "100 guests", priceDisplay: "₹1,450" },
        { label: "250 guests", priceDisplay: "₹1,350" },
        { label: "500 guests", priceDisplay: "₹1,250" },
      ],
      menuSections: [
        {
          title: "Appetizers & Starters",
          subtitle: "Live Kebabs & Bites",
          maxSelect: 3,
          items: ["Paneer Tikka Angara", "Dahi Ke Kebab", "Tandoori Broccoli", "Corn & Cheese Croquettes"],
        },
        {
          title: "Royal Main Course",
          subtitle: "Curries & Breads",
          maxSelect: 4,
          items: ["Paneer Lababdar", "Dal Makhani Bukhara", "Kashmiri Dum Pulao", "Subz Biryani", "Butter Naan"],
        },
        {
          title: "Dessert Boutique",
          subtitle: "Sweet Delights",
          maxSelect: 2,
          items: ["Shahi Tukda with Rabri", "Kesari Jalebi Live Counter", "Gulab Jamun"],
        },
        {
          title: "Live Counters",
          subtitle: "Chaat & Grill",
          maxSelect: 2,
          items: ["Pani Puri Station", "Tandoori Grill Counter", "Pasta Live Counter"],
        },
      ],
    },
    {
      id: "royal-shahi-platinum",
      name: "Royal Shahi Feast (Platinum Menu)",
      shortLabel: "Platinum Menu",
      price: 1850,
      currency: "₹",
      priceDisplay: "₹1,850",
      category: "Per Plate",
      admitCount: 1,
      description: "Seven-course live gourmet dining with an imported mocktail bar, artisanal kebabs and a dessert boutique.",
      badge: "Signature",
      features: [
        "7-Course Live Dining",
        "Imported Mocktail Bar",
        "Dessert Boutique",
        "Dedicated Service Brigade",
        "Live Counters",
        "Premium Crockery",
      ],
      inclusions: [
        "7-Course Live Dining",
        "Imported Mocktail Bar",
        "Dessert Boutique",
        "Dedicated Service Brigade",
        "Live Counters",
        "Premium Crockery",
      ],
      guestTiers: [
        { label: "100 guests", priceDisplay: "₹1,850" },
        { label: "250 guests", priceDisplay: "₹1,750" },
        { label: "500 guests", priceDisplay: "₹1,650" },
        { label: "50 guests", priceDisplay: "₹2,000" },
      ],
      menuSections: [
        {
          title: "Appetizers & Starters",
          subtitle: "Live Kebabs & Bites",
          maxSelect: 3,
          items: ["Paneer Tikka Angara", "Dahi Ke Kebab", "Tandoori Broccoli", "Corn & Cheese Croquettes", "Chilli Chicken"],
        },
        {
          title: "Royal Main Course",
          subtitle: "Curries & Breads",
          maxSelect: 4,
          items: ["Paneer Lababdar", "Dal Makhani Bukhara", "Kashmiri Dum Pulao", "Subz Biryani", "Butter Naan"],
        },
        {
          title: "Dessert Boutique",
          subtitle: "Sweet Delights",
          maxSelect: 2,
          items: ["Shahi Tukda with Rabri", "Kesari Jalebi Live Counter", "Gulab Jamun"],
        },
        {
          title: "Live Counters",
          subtitle: "Chaat & Grill",
          maxSelect: 2,
          items: ["Pani Puri Station", "Tandoori Grill Counter", "Pasta Live Counter"],
        },
      ],
    },
  ],

  mandaps: [
    {
      id: "royal-rajputana-carved-mandap",
      category: "Traditional Royal",
      name: "Royal Rajputana Carved Mandap",
      description: "Hand-carved Shekhawati arches, brass inlay and deep maroon drapes create a stately backdrop for traditional pheras and family portraits.",
      dimensions: "20 × 20 × 14 ft",
      image: "/images/mandap/mandap-1.webp",
      options: [
        {
          id: "royal-rajputana-classic",
          name: "Royal Rajputana – Classic",
          description: "Traditional carved Shekhawati arches with deep maroon velvet drapes.",
          image: "/images/mandap/mandap-1.webp",
        },
        {
          id: "royal-rajputana-floral",
          name: "Royal Rajputana – Floral Accent",
          description: "Carved arches layered with fresh marigold and rose garlands.",
          image: "/images/mandap/mandap-2.webp",
        },
        {
          id: "royal-rajputana-grand-gold",
          name: "Royal Rajputana – Grand Gold",
          description: "Brass-inlay pillars with warm champagne gold canopy detailing.",
          image: "/images/mandap/mandap-3.webp",
        },
      ],
    },
    {
      id: "floating-floral-dome-mandap",
      category: "Floral Ethereal",
      name: "Floating Floral Dome Mandap",
      description: "A suspended dome of fresh and preserved florals above a circular platform, designed to feel airy from every guest sightline.",
      dimensions: "18 × 18 × 15 ft",
      image: "/images/mandap/mandap-2.webp",
      options: [
        {
          id: "floating-floral-ivory",
          name: "Floating Floral Dome – Ivory & Blush",
          description: "Suspended ivory and blush floral canopy over a circular platform.",
          image: "/images/mandap/mandap-2.webp",
        },
        {
          id: "floating-floral-crimson",
          name: "Floating Floral Dome – Crimson Cascade",
          description: "Layered red and champagne floral trails with warm ambient uplighting.",
          image: "/images/mandap/mandap-1.webp",
        },
        {
          id: "floating-floral-minimal",
          name: "Floating Floral Dome – Garden Minimal",
          description: "Open-air botanical ring with understated foliage and glass accents.",
          image: "/images/mandap/mandap-3.webp",
        },
      ],
    },
    {
      id: "temple-pillar-mandap",
      category: "Temple Heritage",
      name: "Temple Pillar Mandap",
      description: "South Indian temple-inspired pillars in warm ivory and gold, with a carved ceiling panel and a low, intimate seating plan.",
      dimensions: "16 × 16 × 12 ft",
      image: "/images/mandap/mandap-3.webp",
      options: [
        {
          id: "temple-pillar-ivory-gold",
          name: "Temple Pillar – Ivory & Gold",
          description: "Carved ivory pillars with traditional brass bell and ceiling detailing.",
          image: "/images/mandap/mandap-3.webp",
        },
        {
          id: "temple-pillar-jasmine",
          name: "Temple Pillar – Jasmine Garland",
          description: "Heritage pillars dressed with fresh jasmine and mango-leaf torans.",
          image: "/images/mandap/mandap-2.webp",
        },
        {
          id: "temple-pillar-royal",
          name: "Temple Pillar – Royal Heritage",
          description: "Extended carved mandapam canopy with ceremonial brass lamps.",
          image: "/images/mandap/mandap-1.webp",
        },
      ],
    },
  ],

  stages: [
    {
      id: "majestic-royal-reception-stage",
      category: "Royal Reception",
      name: "Majestic Royal Reception Stage",
      description: "Tiered royal staging with carved panels, velvet drapes and a central throne setting for receptions and grand entrances.",
      dimensions: "28 × 18 × 15 ft",
      image: "/images/mandap/gallery-1.webp",
      options: [
        {
          id: "majestic-royal-burgundy",
          name: "Majestic Royal – Burgundy & Gold",
          description: "Carved royal backdrop with deep burgundy velvet drapes and throne seating.",
          image: "/images/mandap/gallery-1.webp",
        },
        {
          id: "majestic-royal-champagne",
          name: "Majestic Royal – Champagne Arch",
          description: "Triple-arched champagne backdrop with warm chandelier lighting.",
          image: "/images/mandap/gallery-2.webp",
        },
        {
          id: "majestic-royal-grand",
          name: "Majestic Royal – Grand Tiered",
          description: "Elevated two-tier reception stage with symmetrical floral urns.",
          image: "/images/mandap/gallery-3.webp",
        },
      ],
    },
    {
      id: "minimalist-geometric-floral-stage",
      category: "Modern Minimal",
      name: "Minimalist Geometric Floral Stage",
      description: "Architectural white panels softened with single-variety florals — a calm, contemporary stage that photographs beautifully.",
      dimensions: "24 × 16 × 14 ft",
      image: "/images/mandap/gallery-2.webp",
      options: [
        {
          id: "minimalist-ivory-panel",
          name: "Minimalist Geometric – Ivory Panels",
          description: "Clean architectural ivory panels with asymmetrical white floral clusters.",
          image: "/images/mandap/gallery-2.webp",
        },
        {
          id: "minimalist-sage-botanical",
          name: "Minimalist Geometric – Sage & Gold",
          description: "Brushed gold geometric frames accented with muted sage foliage.",
          image: "/images/mandap/gallery-3.webp",
        },
        {
          id: "minimalist-pastel-arch",
          name: "Minimalist Geometric – Pastel Arch",
          description: "Contemporary layered arches with soft pastel florals and warm wash.",
          image: "/images/mandap/gallery-1.webp",
        },
      ],
    },
    {
      id: "grand-mughal-backdrop-stage",
      category: "Mughal Heritage",
      name: "Grand Mughal Backdrop Stage",
      description: "Jali screens, scalloped arches and jewel-toned drapes for a reception that feels rooted in Mughal courtly design.",
      dimensions: "30 × 20 × 16 ft",
      image: "/images/mandap/gallery-3.webp",
      options: [
        {
          id: "mughal-jali-classic",
          name: "Grand Mughal – Jali Screen",
          description: "Intricate carved jali screens with scalloped central arch and warm backlighting.",
          image: "/images/mandap/gallery-3.webp",
        },
        {
          id: "mughal-jewel-drape",
          name: "Grand Mughal – Jewel Drape",
          description: "Rich wine and antique gold drapes framing a royal couple sofa.",
          image: "/images/mandap/gallery-1.webp",
        },
        {
          id: "mughal-courtyard",
          name: "Grand Mughal – Courtyard Arch",
          description: "Multi-arch courtyard facade with hanging brass lanterns and floral borders.",
          image: "/images/mandap/gallery-2.webp",
        },
      ],
    },
  ],

  equipment: [
    {
      category: "Chairs",
      summary: "Banquet, Maharaja and cross-back seating for ceremonies and receptions.",
      items: ["Ivory Padded Banquet Chair", "Maharaja High-Back Chair", "Rustic Cross-Back Chair"],
    },
    {
      category: "Tables",
      summary: "Round banquet and rectangular buffet tables for your event layout.",
      items: ["Round 10-Seater Banquet Table (72-inch diameter)", "Rectangular Buffet Table"],
    },
    {
      category: "Sofas & Lounge Seating",
      summary: "Curated lounge sofas and couple seating arrangements.",
      items: ["Maharaja Lounge Setting", "VIP Reception Sofas"],
    },
    {
      category: "Lighting & Backdrops",
      summary: "Architectural illumination, backdrops and ceremony ambience.",
      items: ["Ambient Wedding Lighting", "Jali & Floral Backdrops", "Other Event Essentials"],
    },
  ],

  gallery: {
    crowdCelebration: {
      src: "/images/mandap/gallery-1.webp",
      alt: "Reception Under the Stars — Event Point Ranchi",
      caption: "Reception Under the Stars — Event Celebrations.",
      badge: "EVENT CELEBRATIONS",
    },
    dandiyaAction: {
      src: "/images/mandap/mandap-1.webp",
      alt: "Royal Rajputana Carved Mandap — Event Point Ranchi",
      caption: "Royal Rajputana Carved Mandap — 20 × 20 × 14 ft.",
      badge: "MANDAP DESIGNS",
    },
    liveDholMaster: {
      src: "/images/mandap/mandap-2.webp",
      alt: "Floating Floral Dome Mandap — Event Point Ranchi",
      caption: "Floating Floral Dome Mandap — 18 × 18 × 15 ft.",
      badge: "MANDAP DESIGNS",
    },
    garbaDancers: {
      src: "/images/mandap/gallery-2.webp",
      alt: "Garden Sangeet Evening — Event Point Ranchi",
      caption: "Garden Sangeet Evening — Event Celebrations.",
      badge: "EVENT CELEBRATIONS",
    },
    festivalVenueAmbiance: {
      src: "/images/mandap/banner-hero.webp",
      alt: "Event Point Ranchi wedding mandap and reception setup",
      caption: "Mandaps, stage designs, furniture and event equipment — planned and delivered by one Ranchi team.",
      badge: "EVENT POINT RANCHI",
    },
    festivalFood: {
      src: "/images/mandap/catering-1.webp",
      alt: "Royal Feasts & Catering — Event Point Ranchi",
      caption: "Curated culinary experiences for grand celebrations in Ranchi.",
      badge: "ROYAL CATERING",
    },
  },

  contact: {
    enquiryEmail: "info@eventpointranchi.com",
    alternateEmail: "info@eventpointranchi.com",
    helplineNumber: "+91 98765 43210",
    phoneNumbers: ["+91 98765 43210"],
    officeLocation: "Event Point, Main Road, Ranchi, Jharkhand 834001, India",
    note: "Tell us your date, guest count and what matters most — we will reply with availability and an itemised quotation.",
  },

  contacts: {
    phones: ["+91 98765 43210"],
    emails: ["info@eventpointranchi.com"],
  },

  socialLinks: [
    { label: "Instagram", href: "https://www.instagram.com/raas_utsav_2026/" },
  ],
};

/**
 * Pass tiers ordered by price (ascending), used by pricing disclosures, policy
 * tables and structured data so no tier list is ever hardcoded twice.
 *
 * PRICING SOURCE OF TRUTH: the live `passes` table in PostgreSQL is authoritative.
 * Every booking, payment order and receipt is priced server-side from `Pass.price`
 * (see lib/passes.ts and app/api/bookings/route.ts). The `price` values in this file
 * are the cached public presentation copy and must always mirror the database
 * records shown by `pnpm run db:inventory`; syncPassCatalog() logs a warning if the
 * two ever diverge.
 */
export const passesByPrice: PassTier[] = [...eventData.passes].sort(
  (a, b) => a.price - b.price
);

function groupByCategory<T extends { category: string }>(items: T[]) {
  const map = new Map<string, T[]>();
  for (const item of items) {
    const list = map.get(item.category) ?? [];
    list.push(item);
    map.set(item.category, list);
  }
  return Array.from(map.entries()).map(([category, options]) => ({ category, options }));
}

export const mandapCategories = groupByCategory(eventData.mandaps);
export const stageCategories = groupByCategory(eventData.stages);

export function getMandapById(id: string | null | undefined) {
  if (!id) return null;
  return eventData.mandaps.find((m) => m.id === id) ?? null;
}

export function getStageById(id: string | null | undefined) {
  if (!id) return null;
  return eventData.stages.find((s) => s.id === id) ?? null;
}

export function getMandapOptionById(id: string | null | undefined) {
  if (!id) return null;
  for (const parent of eventData.mandaps) {
    const opt = parent.options.find((o) => o.id === id);
    if (opt) return { parent, option: opt };
    if (parent.id === id && parent.options[0]) return { parent, option: parent.options[0] };
  }
  return null;
}

export function getStageOptionById(id: string | null | undefined) {
  if (!id) return null;
  for (const parent of eventData.stages) {
    const opt = parent.options.find((o) => o.id === id);
    if (opt) return { parent, option: opt };
    if (parent.id === id && parent.options[0]) return { parent, option: parent.options[0] };
  }
  return null;
}
