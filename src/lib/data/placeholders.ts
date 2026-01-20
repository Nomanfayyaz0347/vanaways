// TODO: Replace with Strapi API data
// This file contains all placeholder data for the Vanaways website clone

export interface Van {
  id: number
  name: string
  slug: string
  manufacturer: {
    name: string
    slug: string
    logo: string
  }
  monthlyPrice: number
  images: string[]
  fuelType: string
  transmission: string
  bodyType: string
  loadLength: number
  loadHeight: number
  loadWidth: number
  payload: number
  badges: string[]
  description: string
  specifications: Array<{ label: string; value: string }>
}

export interface Manufacturer {
  id: number
  name: string
  slug: string
  logo: string
  models?: Array<{ id: number; name: string; slug: string }>
}

export interface NewsArticle {
  id: number
  title: string
  slug: string
  excerpt: string
  publishedAt: string
  featuredImage: string
  author: {
    name: string
    avatar: string
  }
}

export interface Review {
  id: number
  name: string
  rating: number
  date: string
  text: string
  avatar: string
}

export const PLACEHOLDER_VANS: Van[] = [
  {
    id: 1,
    name: 'Transit Custom Limited',
    slug: 'transit-custom-limited',
    manufacturer: {
      name: 'Ford',
      slug: 'ford',
      logo: 'https://placehold.co/120x60/fff/666?text=Ford',
    },
    monthlyPrice: 289,
    images: [
      'https://placehold.co/800x600/e5e5e5/666666?text=Ford+Transit',
      'https://placehold.co/800x600/e5e5e5/666666?text=Side+View',
      'https://placehold.co/800x600/e5e5e5/666666?text=Interior',
    ],
    fuelType: 'Diesel',
    transmission: 'Manual',
    bodyType: 'Panel Van Medium',
    loadLength: 2512,
    loadHeight: 1397,
    loadWidth: 1580,
    payload: 1200,
    badges: ['Special Offer', 'Fast Delivery'],
    description: '[Full van description from Strapi will appear here. This will include detailed information about the vehicle features, specifications, and benefits.]',
    specifications: [
      { label: 'Transmission', value: 'Manual' },
      { label: 'Fuel Type', value: 'Diesel' },
      { label: 'Engine', value: '2.0L EcoBlue' },
      { label: 'Body Type', value: 'Panel Van Medium' },
      { label: 'Load Length', value: '2512mm' },
      { label: 'Load Height', value: '1397mm' },
      { label: 'Load Width', value: '1580mm' },
      { label: 'Payload', value: '1200kg' },
    ],
  },
  {
    id: 2,
    name: 'Sprinter 314 CDI',
    slug: 'sprinter-314-cdi',
    manufacturer: {
      name: 'Mercedes-Benz',
      slug: 'mercedes-benz',
      logo: 'https://placehold.co/120x60/fff/666?text=Mercedes',
    },
    monthlyPrice: 349,
    images: [
      'https://placehold.co/800x600/e5e5e5/666666?text=Mercedes+Sprinter',
      'https://placehold.co/800x600/e5e5e5/666666?text=Side+View',
    ],
    fuelType: 'Diesel',
    transmission: 'Automatic',
    bodyType: 'Panel Van Large',
    loadLength: 3259,
    loadHeight: 1662,
    loadWidth: 1780,
    payload: 1305,
    badges: ['Premium'],
    description: '[Mercedes Sprinter description from Strapi]',
    specifications: [
      { label: 'Transmission', value: 'Automatic' },
      { label: 'Fuel Type', value: 'Diesel' },
      { label: 'Engine', value: '2.1L CDI' },
      { label: 'Body Type', value: 'Panel Van Large' },
      { label: 'Load Length', value: '3259mm' },
      { label: 'Load Height', value: '1662mm' },
      { label: 'Payload', value: '1305kg' },
    ],
  },
  {
    id: 3,
    name: 'Transporter T32',
    slug: 'transporter-t32',
    manufacturer: {
      name: 'Volkswagen',
      slug: 'volkswagen',
      logo: 'https://placehold.co/120x60/fff/666?text=VW',
    },
    monthlyPrice: 319,
    images: [
      'https://placehold.co/800x600/e5e5e5/666666?text=VW+Transporter',
    ],
    fuelType: 'Diesel',
    transmission: 'Manual',
    bodyType: 'Panel Van Medium',
    loadLength: 2600,
    loadHeight: 1410,
    loadWidth: 1620,
    payload: 1100,
    badges: ['Popular'],
    description: '[VW Transporter description from Strapi]',
    specifications: [
      { label: 'Transmission', value: 'Manual' },
      { label: 'Fuel Type', value: 'Diesel' },
      { label: 'Body Type', value: 'Panel Van Medium' },
      { label: 'Payload', value: '1100kg' },
    ],
  },
  {
    id: 4,
    name: 'Trafic L2H1',
    slug: 'trafic-l2h1',
    manufacturer: {
      name: 'Renault',
      slug: 'renault',
      logo: 'https://placehold.co/120x60/fff/666?text=Renault',
    },
    monthlyPrice: 269,
    images: [
      'https://placehold.co/800x600/e5e5e5/666666?text=Renault+Trafic',
    ],
    fuelType: 'Diesel',
    transmission: 'Manual',
    bodyType: 'Panel Van Medium',
    loadLength: 2480,
    loadHeight: 1387,
    loadWidth: 1560,
    payload: 1200,
    badges: ['Special Offer'],
    description: '[Renault Trafic description from Strapi]',
    specifications: [
      { label: 'Transmission', value: 'Manual' },
      { label: 'Fuel Type', value: 'Diesel' },
      { label: 'Body Type', value: 'Panel Van Medium' },
      { label: 'Payload', value: '1200kg' },
    ],
  },
  {
    id: 5,
    name: 'Partner L2',
    slug: 'partner-l2',
    manufacturer: {
      name: 'Peugeot',
      slug: 'peugeot',
      logo: 'https://placehold.co/120x60/fff/666?text=Peugeot',
    },
    monthlyPrice: 229,
    images: [
      'https://placehold.co/800x600/e5e5e5/666666?text=Peugeot+Partner',
    ],
    fuelType: 'Diesel',
    transmission: 'Manual',
    bodyType: 'Panel Van Small',
    loadLength: 1817,
    loadHeight: 1250,
    loadWidth: 1560,
    payload: 1000,
    badges: ['Fast Delivery'],
    description: '[Peugeot Partner description from Strapi]',
    specifications: [
      { label: 'Transmission', value: 'Manual' },
      { label: 'Fuel Type', value: 'Diesel' },
      { label: 'Body Type', value: 'Panel Van Small' },
      { label: 'Payload', value: '1000kg' },
    ],
  },
]

export const PLACEHOLDER_MANUFACTURERS: Manufacturer[] = [
  {
    id: 1,
    name: 'Ford',
    slug: 'ford',
    logo: 'https://placehold.co/160x80/fff/666?text=Ford',
    models: [
      { id: 101, name: 'Transit', slug: 'transit' },
      { id: 102, name: 'Transit Custom', slug: 'transit-custom' },
      { id: 103, name: 'Transit Connect', slug: 'transit-connect' },
      { id: 104, name: 'Ranger', slug: 'ranger' },
    ]
  },
  {
    id: 2,
    name: 'Mercedes-Benz',
    slug: 'mercedes-benz',
    logo: 'https://placehold.co/160x80/fff/666?text=Mercedes',
    models: [
      { id: 201, name: 'Sprinter', slug: 'sprinter' },
      { id: 202, name: 'Vito', slug: 'vito' },
      { id: 203, name: 'Citan', slug: 'citan' },
    ]
  },
  {
    id: 3,
    name: 'Volkswagen',
    slug: 'volkswagen',
    logo: 'https://placehold.co/160x80/fff/666?text=VW',
    models: [
      { id: 301, name: 'Caddy', slug: 'caddy' },
      { id: 302, name: 'Transporter', slug: 'transporter' },
      { id: 303, name: 'Crafter', slug: 'crafter' },
    ]
  },
  {
    id: 4,
    name: 'Renault',
    slug: 'renault',
    logo: 'https://placehold.co/160x80/fff/666?text=Renault',
    models: [
      { id: 401, name: 'Kangoo', slug: 'kangoo' },
      { id: 402, name: 'Trafic', slug: 'trafic' },
      { id: 403, name: 'Master', slug: 'master' },
    ]
  },
  {
    id: 5,
    name: 'Peugeot',
    slug: 'peugeot',
    logo: 'https://placehold.co/160x80/fff/666?text=Peugeot',
    models: [
      { id: 501, name: 'Partner', slug: 'partner' },
      { id: 502, name: 'Expert', slug: 'expert' },
      { id: 503, name: 'Boxer', slug: 'boxer' },
    ]
  },
  {
    id: 6,
    name: 'Citroën',
    slug: 'citroen',
    logo: 'https://placehold.co/160x80/fff/666?text=Citroen',
    models: [
      { id: 601, name: 'Berlingo', slug: 'berlingo' },
      { id: 602, name: 'Dispatch', slug: 'dispatch' },
      { id: 603, name: 'Relay', slug: 'relay' },
    ]
  },
  {
    id: 7,
    name: 'Nissan',
    slug: 'nissan',
    logo: 'https://placehold.co/160x80/fff/666?text=Nissan',
    models: [
      { id: 701, name: 'Primastar', slug: 'primastar' },
      { id: 702, name: 'Interstar', slug: 'interstar' },
    ]
  },
  {
    id: 8,
    name: 'Toyota',
    slug: 'toyota',
    logo: 'https://placehold.co/160x80/fff/666?text=Toyota',
    models: [
      { id: 801, name: 'Proace', slug: 'proace' },
      { id: 802, name: 'Proace City', slug: 'proace-city' },
      { id: 803, name: 'Hilux', slug: 'hilux' },
    ]
  },
  {
    id: 9,
    name: 'Vauxhall',
    slug: 'vauxhall',
    logo: 'https://placehold.co/160x80/fff/666?text=Vauxhall',
    models: [
      { id: 901, name: 'Combo', slug: 'combo' },
      { id: 902, name: 'Vivaro', slug: 'vivaro' },
      { id: 903, name: 'Movano', slug: 'movano' },
    ]
  },
]

export const PLACEHOLDER_NEWS: NewsArticle[] = [
  {
    id: 1,
    title: 'Best Small Vans for Urban Deliveries in 2025',
    slug: 'best-small-vans-2025',
    excerpt: 'Discover our top picks for compact commercial vehicles perfect for city driving and tight parking spaces...',
    publishedAt: '2025-01-10T10:00:00Z',
    featuredImage: 'https://placehold.co/800x600/e5e5e5/666666?text=News+Image',
    author: {
      name: 'John Smith',
      avatar: 'https://placehold.co/200x200/e5e5e5/666666?text=Author',
    },
  },
  {
    id: 2,
    title: 'Electric Vans: The Future of Commercial Transport',
    slug: 'electric-vans-future',
    excerpt: 'Learn about the latest electric van models and how they can reduce your operating costs and carbon footprint...',
    publishedAt: '2025-01-08T14:30:00Z',
    featuredImage: 'https://placehold.co/800x600/e5e5e5/666666?text=News+Image',
    author: {
      name: 'Sarah Johnson',
      avatar: 'https://placehold.co/200x200/e5e5e5/666666?text=Author',
    },
  },
  {
    id: 3,
    title: 'Van Finance Options Explained',
    slug: 'van-finance-options',
    excerpt: 'A comprehensive guide to understanding lease, hire purchase, and contract hire options for your business...',
    publishedAt: '2025-01-05T09:15:00Z',
    featuredImage: 'https://placehold.co/800x600/e5e5e5/666666?text=News+Image',
    author: {
      name: 'Mike Davies',
      avatar: 'https://placehold.co/200x200/e5e5e5/666666?text=Author',
    },
  },
]

export const PLACEHOLDER_REVIEWS: Review[] = [
  {
    id: 1,
    name: 'Michael Osinegaje',
    rating: 5,
    date: '31 October 2025',
    text: 'Vanaways is really good. I can never describe them as the delivery can\'t be smoother than it was. Those guys are professional and I will use them time they help me...',
    avatar: 'https://placehold.co/80x80/e5e5e5/666666?text=MO',
  },
  {
    id: 2,
    name: 'John Owens',
    rating: 5,
    date: '7 Jan 2025',
    text: 'The whole service from start to finish I can fault it. We went to the vehicle that I wanted. Within 2 weeks the hire vehicle was sourced and delivered into me so well out of the logistics and taking care of me...',
    avatar: 'https://placehold.co/80x80/e5e5e5/666666?text=JO',
  },
  {
    id: 3,
    name: 'Charles B',
    rating: 5,
    date: '30 May 2025',
    text: 'I recently bought a new Ranger Platinum from Vanaways. Ideal! With Chris Bowers who talked right through the whole process really straight forward as hell me as I would highly recommend as all look forward to...',
    avatar: 'https://placehold.co/80x80/e5e5e5/666666?text=CB',
  },
  {
    id: 4,
    name: 'David Thompson',
    rating: 5,
    date: '2 weeks ago',
    text: 'Excellent service from start to finish. The team helped me find the perfect van for my business and the delivery was incredibly quick. Highly recommended!',
    avatar: 'https://placehold.co/80x80/e5e5e5/666666?text=DT',
  },
  {
    id: 5,
    name: 'Emma Wilson',
    rating: 5,
    date: '1 month ago',
    text: 'Very professional and knowledgeable staff. They made the whole process easy and stress-free. Great value for money too!',
    avatar: 'https://placehold.co/80x80/e5e5e5/666666?text=EW',
  },
  {
    id: 6,
    name: 'James Brown',
    rating: 5,
    date: '3 weeks ago',
    text: 'Best van dealer I\'ve dealt with. Transparent pricing, no hidden fees, and excellent after-sales support. Would definitely use again.',
    avatar: 'https://placehold.co/80x80/e5e5e5/666666?text=JB',
  },
]

export const VALUE_PROPOSITIONS = [
  {
    id: 1,
    title: 'Van Sales, Hassle Free',
    description: 'Simple, transparent pricing with no hidden fees',
    icon: 'truck',
  },
  {
    id: 2,
    title: 'Free UK Delivery',
    description: 'Fast, free delivery anywhere in the UK',
    icon: 'package',
  },
  {
    id: 3,
    title: 'Part Exchange',
    description: 'Get a great price for your current vehicle',
    icon: 'refresh-cw',
  },
  {
    id: 4,
    title: '5 Star Service',
    description: 'Rated 4.8/5 on Google by our customers',
    icon: 'star',
  },
]
