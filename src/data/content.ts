import { Service, Testimonial, Bundle, Product, FAQ, PortfolioItem } from '../types';

export const services: Service[] = [
  {
    id: 'banners',
    title: 'Banners',
    description: 'Indoor and outdoor vinyl banners in any size. Grommets, pole pockets, hemming available.',
    icon: 'flag'
  },
  {
    id: 'yard-signs',
    title: 'Yard Signs',
    description: 'Coroplast yard signs for real estate, campaigns, events. Stakes included.',
    icon: 'home'
  },
  {
    id: 'window-vinyl',
    title: 'Window & Wall Vinyl',
    description: 'Window decals, perforated vinyl, wall graphics. Easy to apply and remove.',
    icon: 'square'
  },
  {
    id: 'business-signs',
    title: 'Business Signage',
    description: 'Non-electrical storefront signs, A-frames, dimensional letters, and panels.',
    icon: 'store'
  },
  {
    id: 'event-graphics',
    title: 'Event & Tradeshow',
    description: 'Retractable banners, table covers, backdrop displays, and promotional materials.',
    icon: 'calendar'
  },
  {
    id: 'stickers',
    title: 'Sticker & Decal Runs',
    description: 'Custom stickers and decals in any quantity. Die-cut shapes, kiss-cut sheets.',
    icon: 'tag'
  },
  {
    id: 'design',
    title: 'Design Services',
    description: 'Professional design help. From concept to print-ready files.',
    icon: 'pen-tool'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Mike Rodriguez',
    business: 'Rodriguez Roofing',
    projectType: 'Yard signs & banners',
    text: 'Got our full signage order done in under a week. Clean work, fair price, zero hassle. Swift Signs gets it.',
    rating: 5
  },
  {
    id: '2',
    name: 'Sarah Chen',
    business: 'Westside Realty',
    projectType: 'Yard sign package',
    text: 'I order signs every month and they\'re always perfect. Fast turnaround and the online ordering makes reorders so easy.',
    rating: 5
  },
  {
    id: '3',
    name: 'James Patterson',
    business: 'The Daily Grind Coffee',
    projectType: 'Window graphics + A-frame',
    text: 'Opened our second location and needed signage quick. Swift Signs delivered in 3 days and it looks amazing.',
    rating: 5
  },
  {
    id: '4',
    name: 'Lisa Turner',
    business: 'Turner Events',
    projectType: 'Tradeshow displays',
    text: 'Professional quality at a great price. The retractable banners are perfect for our events and easy to transport.',
    rating: 5
  },
  {
    id: '5',
    name: 'David Kim',
    business: 'Kim\'s HVAC',
    projectType: 'Building signage',
    text: 'Our storefront looks like a million bucks. Design was included and they nailed it on the first proof. Highly recommend.',
    rating: 5
  },
  {
    id: '6',
    name: 'Amanda Foster',
    business: 'City Council Campaign',
    projectType: 'Campaign materials',
    text: 'Rush order for 500 yard signs and 10 banners. They delivered on time and the quality was excellent. Game changer.',
    rating: 5
  }
];

export const bundles: Bundle[] = [
  {
    id: 'contractor',
    title: 'Contractor Starter Pack',
    description: 'Everything you need to start branding your business',
    items: ['2 vinyl banners (3x6ft)', '10 yard signs (18x24")', '50 business stickers'],
    popular: true
  },
  {
    id: 'realtor',
    title: 'Realtor Pack',
    description: 'Complete open house and directional signage',
    items: ['5 open house signs', '10 directional arrows', '2 hanging signs', 'Stake set included']
  },
  {
    id: 'business-launch',
    title: 'New Business Launch',
    description: 'Make a strong first impression',
    items: ['Window decal package', '1 outdoor banner (4x8ft)', 'A-frame sidewalk insert', 'Business cards (500)'],
    popular: true
  }
];

export const products: Product[] = [
  {
    id: 'banners',
    name: 'Vinyl Banners',
    category: 'Banners',
    sizes: ['2x4 ft', '3x6 ft', '4x8 ft', '5x10 ft', 'Custom'],
    materials: ['13oz vinyl', '18oz vinyl (heavy duty)', 'Mesh (wind-resistant)'],
    description: 'Durable vinyl banners for indoor and outdoor use. Available with grommets, pole pockets, or hemmed edges.',
    typicalTurnaround: '2-3 business days',
    useCases: ['Grand openings', 'Events', 'Sales promotions', 'Construction sites', 'Trade shows']
  },
  {
    id: 'yard-signs',
    name: 'Yard Signs',
    category: 'Signs',
    sizes: ['12x18"', '18x24"', '24x18"', '24x32"'],
    materials: ['4mm coroplast', '6mm coroplast (extra sturdy)', 'Aluminum (premium)'],
    description: 'Weather-resistant yard signs perfect for real estate, political campaigns, and events.',
    typicalTurnaround: '1-2 business days',
    useCases: ['Real estate', 'Political campaigns', 'Directional signs', 'Event parking', 'Construction notices']
  },
  {
    id: 'window-decals',
    name: 'Window Graphics',
    category: 'Vinyl',
    sizes: ['Custom cut to size', 'Full window coverage'],
    materials: ['Clear vinyl', 'White vinyl', 'Perforated window film', 'Frosted vinyl'],
    description: 'Window decals and perforated graphics for storefronts and offices.',
    typicalTurnaround: '2-4 business days',
    useCases: ['Storefront windows', 'Office branding', 'Privacy graphics', 'Hours & info']
  },
  {
    id: 'stickers',
    name: 'Custom Stickers',
    category: 'Stickers',
    sizes: ['1-2" circles/squares', '3-4" standard', '5-6" large', 'Custom shapes'],
    materials: ['Gloss vinyl', 'Matte vinyl', 'Clear vinyl', 'Holographic'],
    description: 'Custom stickers in any shape or size. Perfect for branding, products, and giveaways.',
    typicalTurnaround: '3-5 business days',
    useCases: ['Product labels', 'Brand stickers', 'Giveaways', 'Packaging', 'Laptop stickers']
  }
];

export const faqs: FAQ[] = [
  {
    id: '1',
    question: 'What are your typical turnaround times?',
    answer: 'Standard turnaround is 2-5 business days depending on the product. We offer rush options (same-day and next-day) on select items for an additional fee. Turnaround begins after artwork approval.',
    category: 'General'
  },
  {
    id: '2',
    question: 'Do I need to have artwork ready?',
    answer: 'Not necessarily! If you have print-ready artwork (vector files preferred), great. If not, we offer design services. We can create new designs or work with your logos, photos, and ideas. Design fees vary by complexity.',
    category: 'Artwork'
  },
  {
    id: '3',
    question: 'What file formats do you accept?',
    answer: 'We prefer vector files (AI, EPS, PDF) for best quality. We also accept high-resolution images (PNG, JPG, TIFF) at 300dpi minimum. If you\'re unsure, just send what you have and we\'ll let you know if it works.',
    category: 'Artwork'
  },
  {
    id: '4',
    question: 'Do you install signage?',
    answer: 'Yes! We offer professional installation for window graphics and building signage. Installation is priced separately and scheduled after your graphics are ready. We can also provide graphics as "DIY" if you prefer.',
    category: 'Installation'
  },
  {
    id: '5',
    question: 'Can you help with permitted/electrical signs?',
    answer: 'We specialize in non-permitted signage that doesn\'t require electricians (banners, vinyl, window graphics, etc.). However, if you need a channel letter sign, LED cabinet, or other electrical sign, we can coordinate with trusted partners who handle permits and installation.',
    category: 'Services'
  },
  {
    id: '6',
    question: 'How durable are outdoor signs?',
    answer: 'Our outdoor products are made with weather-resistant materials. Banners (13-18oz vinyl) typically last 1-3 years outdoors. Yard signs (coroplast) last 6-12 months. Window graphics typically last 3-5 years. Actual lifespan depends on sun exposure and weather conditions.',
    category: 'Materials'
  },
  {
    id: '7',
    question: 'Do you offer bulk discounts?',
    answer: 'Yes! We offer volume discounts on bulk orders. Contact us with your quantity and details for a custom quote.',
    category: 'Pricing'
  },
  {
    id: '8',
    question: 'What is your refund policy?',
    answer: 'We provide a proof for approval before printing. Once you approve the proof, we proceed with production. If there\'s a printing error or quality issue on our end, we\'ll reprint at no charge. If you need changes after approval, reprints are subject to fees.',
    category: 'Policies'
  },
  {
    id: '9',
    question: 'Do you ship or is it pickup only?',
    answer: 'We offer both! Local pickup is free. We also ship via UPS/FedEx (shipping charges apply). Large format items may require freight shipping.',
    category: 'Delivery'
  },
  {
    id: '10',
    question: 'Can I reorder the same design?',
    answer: 'Absolutely! We keep your artwork on file. Just let us know you want to reorder and we can get started immediately. Many of our customers set up recurring monthly orders.',
    category: 'General'
  }
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: '1',
    title: 'Retail Store Wall Graphics',
    category: 'Wall Graphics',
    image: 'https://images.pexels.com/photos/1797428/pexels-photo-1797428.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Large-scale wall mural for retail environment',
    material: 'Premium vinyl wall graphic'
  },
  {
    id: '2',
    title: 'Corporate Office Signage',
    category: 'Dimensional Letters',
    image: 'https://images.pexels.com/photos/380769/pexels-photo-380769.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'LED-backlit dimensional lobby letters',
    material: 'Acrylic with LED backlighting'
  },
  {
    id: '3',
    title: 'Trade Show Booth Graphics',
    category: 'Large Format',
    image: 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Complete 10x10 booth with backdrop and banners',
    material: 'Fabric and vinyl graphics'
  },
  {
    id: '4',
    title: 'Westside Realty Signs',
    category: 'Yard Signs',
    image: 'https://images.pexels.com/photos/1546168/pexels-photo-1546168.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Real estate yard sign package with directionals',
    material: '4mm coroplast'
  },
  {
    id: '5',
    title: 'Daily Grind Coffee Shop',
    category: 'Storefront',
    image: 'https://images.pexels.com/photos/2788792/pexels-photo-2788792.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Window graphics and A-frame sidewalk sign',
    material: 'Perforated vinyl'
  },
  {
    id: '6',
    title: 'Grand Opening Banner',
    category: 'Banners',
    image: 'https://images.pexels.com/photos/3184398/pexels-photo-3184398.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Large format outdoor banner',
    material: '18oz vinyl with grommets'
  },
  {
    id: '7',
    title: 'Turner Events Display',
    category: 'Banners',
    image: 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Retractable banner stands for trade show',
    material: 'Premium banner material'
  },
  {
    id: '8',
    title: 'Building Wrap Graphics',
    category: 'Large Format',
    image: 'https://images.pexels.com/photos/1571459/pexels-photo-1571459.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Large-scale building wrap for retail store',
    material: 'Perforated window film'
  },
  {
    id: '9',
    title: 'Campaign Yard Signs',
    category: 'Yard Signs',
    image: 'https://images.pexels.com/photos/8369648/pexels-photo-8369648.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Political campaign signage package',
    material: '6mm coroplast'
  },
  {
    id: '10',
    title: 'Safety & Wayfinding Signs',
    category: 'Directional',
    image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Interior directional and safety signage package',
    material: 'Aluminum and vinyl'
  },
  {
    id: '11',
    title: 'Restaurant Window Graphics',
    category: 'Storefront',
    image: 'https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Full window coverage with business hours',
    material: 'Frosted and clear vinyl'
  },
  {
    id: '12',
    title: 'Construction Site Banner',
    category: 'Banners',
    image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Large mesh banner for construction fence',
    material: 'Mesh vinyl (wind-resistant)'
  },
  {
    id: '13',
    title: 'Floor Graphics & Decals',
    category: 'Decals',
    image: 'https://images.pexels.com/photos/1571459/pexels-photo-1571459.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Durable floor graphics for retail wayfinding',
    material: 'Slip-resistant floor vinyl'
  },
  {
    id: '14',
    title: 'Brand Sticker Pack',
    category: 'Decals',
    image: 'https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Custom die-cut stickers for product branding',
    material: 'Gloss vinyl'
  }
];

export const materialComparison = [
  {
    material: 'Banner Vinyl',
    weights: ['13oz (standard)', '18oz (heavy duty)', 'Mesh'],
    durability: '1-3 years outdoor',
    bestFor: 'Events, sales, construction sites',
    finishing: 'Grommets, pole pockets, hemming'
  },
  {
    material: 'Coroplast',
    weights: ['4mm (standard)', '6mm (heavy duty)'],
    durability: '6-12 months outdoor',
    bestFor: 'Yard signs, real estate, campaigns',
    finishing: 'Stakes, H-stakes, frames'
  },
  {
    material: 'Window Vinyl',
    weights: ['Clear', 'White', 'Perforated', 'Frosted'],
    durability: '3-5 years',
    bestFor: 'Window graphics, storefronts, office branding',
    finishing: 'Application tape included'
  }
];
