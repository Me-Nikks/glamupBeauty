export const siteConfig = {
  name: 'Glamup Beauty',
  tagline: 'Where Beauty Meets Artistry',
  description: 'Experience premium hair and aesthetics services at Glamup Beauty. From stunning balayage to flawless lashes, our expert stylists create Instagram-worthy looks that inspire confidence.',
  phone: '+91 8098998272',
  email: 'hello@blushbeautybar.com',
  address: {
    street: '',
    suite: '',
    city: 'Tumakuru',
    state: 'Karnataka',
    zip: '',
    country: 'India',
  },
  hours: {
    monday: '10:00 AM - 7:00 PM',
    tuesday: '10:00 AM - 7:00 PM',
    wednesday: '10:00 AM - 8:00 PM',
    thursday: '10:00 AM - 8:00 PM',
    friday: '9:00 AM - 9:00 PM',
    saturday: '9:00 AM - 7:00 PM',
    sunday: '10:00 AM - 5:00 PM',
  },
  social: {
    instagram: 'https://www.instagram.com/glamupbeauty_makeup_salon',
    facebook: 'https://facebook.com/blushbeautybar',
    pinterest: 'https://pinterest.com/blushbeautybar',
    tiktok: 'https://tiktok.com/@blushbeautybar',
  },
  bookingUrl: 'https://booking.blushbeautybar.com',
  instagramHandle: '@glamupbeauty_makeup_salon',
};

export interface ServiceItem {
  name: string;
  description: string;
  price: string;
  duration: string;
}

export interface ServiceCategory {
  slug: string;
  name: string;
  description: string;
  image: string;
  icon: string;
  startingPrice: string;
  services: ServiceItem[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    slug: 'hair',
    name: 'Hair',
    description: 'Precision cuts, stunning color, and expert styling by our master stylists.',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=600&fit=crop',
    icon: 'scissors',
    startingPrice: '₹75+',
    services: [
      {
        name: 'Signature Blowout',
        description: 'Shampoo, conditioning treatment, and styled blowout',
        price: '₹75',
        duration: '45 min',
      },
      {
        name: 'Precision Haircut',
        description: 'Consultation, shampoo, precision cut, and style',
        price: '₹95+',
        duration: '60 min',
      },
      {
        name: 'Balayage',
        description: 'Hand-painted, sun-kissed dimension with toner',
        price: '₹285+',
        duration: '180 min',
      },
      {
        name: 'Full Highlights',
        description: 'Full head of foil highlights with toner',
        price: '₹225+',
        duration: '150 min',
      },
      {
        name: 'Root Touch-Up',
        description: 'All-over root color refresh',
        price: '₹95+',
        duration: '75 min',
      },
      {
        name: 'Gloss Treatment',
        description: 'Adds shine and refreshes color tone',
        price: '₹65',
        duration: '30 min',
      },
      {
        name: 'Keratin Smoothing',
        description: 'Reduces frizz for smooth, shiny hair lasting 3-4 months',
        price: '₹395+',
        duration: '180 min',
      },
      {
        name: 'Bridal Hair',
        description: 'Trial included. Elegant styling for your special day',
        price: '₹350+',
        duration: '120 min',
      },
    ],
  },
  {
    slug: 'nails',
    name: 'Nails',
    description: 'Luxurious manicures and pedicures with premium polish and nail art.',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&h=600&fit=crop',
    icon: 'sparkles',
    startingPrice: '₹45+',
    services: [
      {
        name: 'Glamup Signature Mani',
        description: 'Nail shaping, cuticle care, massage, and luxury polish',
        price: '₹45',
        duration: '35 min',
      },
      {
        name: 'Gel Manicure',
        description: 'Long-lasting gel polish with nail care',
        price: '₹65',
        duration: '45 min',
      },
      {
        name: 'Spa Pedicure',
        description: 'Foot soak, exfoliation, massage, and polish',
        price: '₹75',
        duration: '60 min',
      },
      {
        name: 'Luxury Spa Pedicure',
        description: 'Extended treatment with paraffin, hot stones, and extended massage',
        price: '₹95',
        duration: '75 min',
      },
      {
        name: 'Nail Art',
        description: 'Custom designs per nail',
        price: '₹10+/nail',
        duration: 'Varies',
      },
      {
        name: 'Gel Extensions',
        description: 'Full set of gel nail extensions',
        price: '₹125',
        duration: '90 min',
      },
    ],
  },
  {
    slug: 'lashes',
    name: 'Lashes',
    description: 'Lash lifts, tints, and extensions for captivating eyes.',
    image: 'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=800&h=600&fit=crop',
    icon: 'eye',
    startingPrice: '₹95+',
    services: [
      {
        name: 'Lash Lift',
        description: 'Natural lash perm for lifted, curled lashes',
        price: '₹95',
        duration: '60 min',
      },
      {
        name: 'Lash Lift & Tint',
        description: 'Lift with added color for dramatic effect',
        price: '₹125',
        duration: '75 min',
      },
      {
        name: 'Classic Lash Extensions',
        description: 'Full set of individual lash extensions',
        price: '₹225',
        duration: '120 min',
      },
      {
        name: 'Volume Lash Extensions',
        description: 'Full, fluffy lash look with volume fans',
        price: '₹295',
        duration: '150 min',
      },
      {
        name: 'Hybrid Lash Extensions',
        description: 'Mix of classic and volume for dimension',
        price: '₹265',
        duration: '135 min',
      },
      {
        name: 'Lash Fill',
        description: 'Maintenance for existing extensions (2-3 weeks)',
        price: '₹85+',
        duration: '60 min',
      },
    ],
  },
  {
    slug: 'facials',
    name: 'Facials',
    description: 'Rejuvenating skincare treatments for glowing, healthy skin.',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&h=600&fit=crop',
    icon: 'heart',
    startingPrice: '₹125+',
    services: [
      {
        name: 'Signature Glow Facial',
        description: 'Deep cleansing, exfoliation, and hydration',
        price: '₹125',
        duration: '60 min',
      },
      {
        name: 'Hydrafacial',
        description: 'Multi-step treatment for cleansing, extraction, and hydration',
        price: '₹195',
        duration: '75 min',
      },
      {
        name: 'LED Light Therapy',
        description: 'Add-on treatment for skin rejuvenation',
        price: '₹50',
        duration: '20 min',
      },
      {
        name: 'Microneedling',
        description: 'Collagen-inducing treatment for skin renewal',
        price: '₹295',
        duration: '60 min',
      },
      {
        name: 'Chemical Peel',
        description: 'Exfoliating treatment for smoother, brighter skin',
        price: '₹150+',
        duration: '45 min',
      },
      {
        name: 'Dermaplaning',
        description: 'Gentle exfoliation removing peach fuzz and dead skin',
        price: '₹95',
        duration: '45 min',
      },
    ],
  },
  {
    slug: 'makeup',
    name: 'Makeup',
    description: 'Professional makeup artistry for every occasion.',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&h=600&fit=crop',
    icon: 'star',
    startingPrice: '₹85+',
    services: [
      {
        name: 'Everyday Glam',
        description: 'Polished, natural makeup application',
        price: '₹85',
        duration: '45 min',
      },
      {
        name: 'Special Occasion',
        description: 'Event-ready makeup with lashes',
        price: '₹125',
        duration: '60 min',
      },
      {
        name: 'Bridal Makeup',
        description: 'Long-lasting, photo-perfect bridal look',
        price: '₹250',
        duration: '90 min',
      },
      {
        name: 'Bridal Trial',
        description: 'Consultation and trial for your wedding day',
        price: '₹175',
        duration: '75 min',
      },
      {
        name: 'Makeup Lesson',
        description: 'One-on-one tutorial with personalized tips',
        price: '₹195',
        duration: '90 min',
      },
      {
        name: 'Brow Shaping & Tint',
        description: 'Expert brow shaping with semi-permanent tint',
        price: '₹55',
        duration: '30 min',
      },
    ],
  },
];

export interface Stylist {
  slug: string;
  name: string;
  title: string;
  bio: string;
  specialties: string[];
  image: string;
  instagram: string;
  yearsExperience: number;
  portfolio: string[];
  featured?: boolean;
}

export const stylists: Stylist[] = [
  {
    slug: 'olivia-blake',
    name: 'Olivia Blake',
    title: 'Founder & Creative Director',
    bio: 'With 12 years behind the chair and training in London and NYC, Olivia founded Glamup Beauty with a vision of creating an Instagram-worthy destination where artistry meets luxury. Her signature balayage technique has been featured in Allure and Elle.',
    specialties: ['Balayage', 'Lived-In Color', 'Bridal Styling', 'Transformations'],
    image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=600&h=800&fit=crop',
    instagram: '@glamupbeauty_makeup_salon',
    yearsExperience: 12,
    featured: true,
    portfolio: [
      'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=600&fit=crop',
    ],
  },
  {
    slug: 'mia-santos',
    name: 'Mia Santos',
    title: 'Master Colorist',
    bio: 'Mia is our go-to for vivid colors and creative transformations. Her color work has earned her a devoted Instagram following and features in multiple beauty publications.',
    specialties: ['Vivid Colors', 'Color Correction', 'Dimensional Blonde', 'Creative Color'],
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&h=800&fit=crop',
    instagram: '@glamupbeauty_makeup_salon',
    yearsExperience: 8,
    featured: true,
    portfolio: [
      'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1522337094846-8a818192de1f?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=600&h=600&fit=crop',
    ],
  },
  {
    slug: 'jade-chen',
    name: 'Jade Chen',
    title: 'Lash Artist & Brow Specialist',
    bio: 'Jade is our lash and brow queen, known for creating flawless, natural-looking enhancement that photographs beautifully. Certified in multiple lash extension techniques.',
    specialties: ['Volume Lashes', 'Lash Lifts', 'Brow Lamination', 'Natural Enhancement'],
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&h=800&fit=crop',
    instagram: '@glamupbeauty_makeup_salon',
    yearsExperience: 6,
    portfolio: [
      'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&h=600&fit=crop',
    ],
  },
  {
    slug: 'bella-rose',
    name: 'Bella Rose',
    title: 'Senior Stylist',
    bio: 'Bella specializes in precision cuts and lived-in styles. Her attention to detail and ability to tailor looks to each clients lifestyle has made her a client favorite.',
    specialties: ['Precision Cuts', 'Textured Styles', 'Lived-In Color', 'Styling'],
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&h=800&fit=crop',
    instagram: '@glamupbeauty_makeup_salon',
    yearsExperience: 7,
    portfolio: [
      'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1522337094846-8a818192de1f?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=600&h=600&fit=crop',
    ],
  },
  {
    slug: 'sophia-kim',
    name: 'Sophia Kim',
    title: 'Makeup Artist & Aesthetician',
    bio: 'Sophia brings her fine arts background to every makeup application. Her work has graced weddings, fashion shows, and editorial shoots throughout LA.',
    specialties: ['Bridal Makeup', 'Editorial', 'Facials', 'Skincare'],
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&h=800&fit=crop',
    instagram: '@glamupbeauty_makeup_salon',
    yearsExperience: 9,
    portfolio: [
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1515688594390-b649af70d282?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&h=600&fit=crop',
    ],
  },
  {
    slug: 'nina-patel',
    name: 'Nina Patel',
    title: 'Nail Artist',
    bio: 'Nina transforms nails into works of art. Her intricate nail designs and attention to detail have made her an Instagram sensation.',
    specialties: ['Nail Art', 'Gel Extensions', 'Ombre Nails', 'Custom Designs'],
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=800&fit=crop',
    instagram: '@glamupbeauty_makeup_salon',
    yearsExperience: 5,
    portfolio: [
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1571290274554-6a2eaa771e5f?w=600&h=600&fit=crop',
    ],
  },
];

export interface GalleryItem {
  id: string;
  image: string;
  category: 'hair' | 'color' | 'makeup' | 'nails' | 'lashes';
  stylist: string;
  description: string;
  beforeImage?: string;
  likes: number;
}

export const galleryItems: GalleryItem[] = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=800&h=800&fit=crop',
    category: 'hair',
    stylist: 'Olivia Blake',
    description: 'Bridal waves with face-framing highlights',
    likes: 1247,
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=800&h=800&fit=crop',
    category: 'color',
    stylist: 'Olivia Blake',
    description: 'Sun-kissed balayage transformation',
    likes: 2156,
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&h=800&fit=crop',
    category: 'color',
    stylist: 'Mia Santos',
    description: 'Dimensional blonde with shadow root',
    likes: 1834,
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&h=800&fit=crop',
    category: 'makeup',
    stylist: 'Sophia Kim',
    description: 'Glamorous evening makeup look',
    likes: 987,
  },
  {
    id: '5',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&h=800&fit=crop',
    category: 'nails',
    stylist: 'Nina Patel',
    description: 'Rose gold chrome with accent nail art',
    likes: 1543,
  },
  {
    id: '6',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=800&fit=crop',
    category: 'hair',
    stylist: 'Bella Rose',
    description: 'Modern bob with soft layers',
    likes: 1098,
  },
  {
    id: '7',
    image: 'https://images.unsplash.com/photo-1515688594390-b649af70d282?w=800&h=800&fit=crop',
    category: 'makeup',
    stylist: 'Sophia Kim',
    description: 'Natural bridal glow',
    likes: 2341,
  },
  {
    id: '8',
    image: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800&h=800&fit=crop',
    category: 'color',
    stylist: 'Mia Santos',
    description: 'Vivid rose gold transformation',
    likes: 3102,
  },
  {
    id: '9',
    image: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=800&h=800&fit=crop',
    category: 'nails',
    stylist: 'Nina Patel',
    description: 'Minimalist French with geometric art',
    likes: 876,
  },
  {
    id: '10',
    image: 'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=800&h=800&fit=crop',
    category: 'lashes',
    stylist: 'Jade Chen',
    description: 'Natural volume lash set',
    likes: 1654,
  },
  {
    id: '11',
    image: 'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=800&h=800&fit=crop',
    category: 'hair',
    stylist: 'Olivia Blake',
    description: 'Cascading curls for special occasion',
    likes: 1432,
  },
  {
    id: '12',
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=800&h=800&fit=crop',
    category: 'color',
    stylist: 'Mia Santos',
    description: 'Platinum blonde transformation',
    likes: 2876,
  },
];

export interface BeforeAfter {
  id: string;
  before: string;
  after: string;
  description: string;
  stylist: string;
  service: string;
}

export const beforeAfterItems: BeforeAfter[] = [
  {
    id: '1',
    before: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&h=800&fit=crop',
    after: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=600&h=800&fit=crop',
    description: 'Complete color transformation from dark brunette to dimensional blonde',
    stylist: 'Mia Santos',
    service: 'Full Highlights + Balayage',
  },
  {
    id: '2',
    before: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=800&fit=crop',
    after: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&h=800&fit=crop',
    description: 'Frizzy, damaged hair restored with keratin treatment and fresh color',
    stylist: 'Olivia Blake',
    service: 'Keratin Smoothing + Gloss',
  },
  {
    id: '3',
    before: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&h=800&fit=crop',
    after: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&h=800&fit=crop',
    description: 'Everyday look transformed into red carpet glamour',
    stylist: 'Sophia Kim',
    service: 'Special Occasion Makeup',
  },
  {
    id: '4',
    before: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&h=800&fit=crop',
    after: 'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=600&h=800&fit=crop',
    description: 'Natural lashes enhanced with volume extensions',
    stylist: 'Jade Chen',
    service: 'Volume Lash Extensions',
  },
];

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  service: string;
  stylist: string;
  image?: string;
  verified?: boolean;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Jessica Martinez',
    text: 'Olivia completely transformed my hair! I came in with years of box dye damage and left with the most beautiful, healthy blonde. The entire experience felt like a spa day. I have never felt more confident!',
    rating: 5,
    service: 'Balayage',
    stylist: 'Olivia Blake',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    verified: true,
  },
  {
    id: '2',
    name: 'Amanda Chen',
    text: 'My wedding day makeup was absolutely flawless. Sophia understood exactly what I wanted and created a look that lasted all day and photographed beautifully. Every photo is stunning!',
    rating: 5,
    service: 'Bridal Makeup',
    stylist: 'Sophia Kim',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
    verified: true,
  },
  {
    id: '3',
    name: 'Taylor Williams',
    text: 'Jade is a lash artist! My extensions look so natural yet glamorous. I wake up feeling beautiful every day. Best lashes I have ever had.',
    rating: 5,
    service: 'Volume Lash Extensions',
    stylist: 'Jade Chen',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&h=200&fit=crop',
    verified: true,
  },
  {
    id: '4',
    name: 'Brittany Johnson',
    text: 'Mia took me from basic brown to the most gorgeous rose gold color. I get compliments everywhere I go! She really listened to what I wanted and made it even better.',
    rating: 5,
    service: 'Creative Color',
    stylist: 'Mia Santos',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop',
    verified: true,
  },
  {
    id: '5',
    name: 'Rachel Kim',
    text: 'Nina created the most stunning nail art for my engagement party. She is a true artist! The attention to detail was incredible and they lasted for weeks.',
    rating: 5,
    service: 'Nail Art',
    stylist: 'Nina Patel',
    image: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=200&h=200&fit=crop',
    verified: true,
  },
  {
    id: '6',
    name: 'Lauren Davis',
    text: 'Bella gave me the perfect lived-in bob. She understood my lifestyle and created a cut that looks amazing even when I air dry. Low maintenance but high impact!',
    rating: 5,
    service: 'Precision Cut',
    stylist: 'Bella Rose',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop',
    verified: true,
  },
];

export const instagramPosts = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=400&fit=crop',
    likes: 2847,
    comments: 156,
    link: 'https://www.instagram.com/glamupbeauty_makeup_salon',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=400&fit=crop',
    likes: 3421,
    comments: 234,
    link: 'https://www.instagram.com/glamupbeauty_makeup_salon',
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&h=400&fit=crop',
    likes: 1987,
    comments: 89,
    link: 'https://www.instagram.com/glamupbeauty_makeup_salon',
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&h=400&fit=crop',
    likes: 2156,
    comments: 178,
    link: 'https://www.instagram.com/glamupbeauty_makeup_salon',
  },
  {
    id: '5',
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=400&h=400&fit=crop',
    likes: 4532,
    comments: 312,
    link: 'https://www.instagram.com/glamupbeauty_makeup_salon',
  },
  {
    id: '6',
    image: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=400&h=400&fit=crop',
    likes: 2789,
    comments: 145,
    link: 'https://www.instagram.com/glamupbeauty_makeup_salon',
  },
];

export interface Product {
  id: string;
  name: string;
  brand: string;
  description: string;
  price: string;
  image: string;
  category: 'haircare' | 'skincare' | 'styling' | 'tools';
  bestseller?: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Repair & Restore Shampoo',
    brand: 'Olaplex',
    description: 'Bond-building shampoo for damaged hair',
    price: '₹32',
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400&h=400&fit=crop',
    category: 'haircare',
    bestseller: true,
  },
  {
    id: '2',
    name: 'Hydrating Hair Mask',
    brand: 'Moroccanoil',
    description: 'Deep conditioning treatment with argan oil',
    price: '₹48',
    image: 'https://images.unsplash.com/photo-1585232351009-aa6c70ccb4c1?w=400&h=400&fit=crop',
    category: 'haircare',
  },
  {
    id: '3',
    name: 'Texturizing Spray',
    brand: 'R+Co',
    description: 'Dry texturizing spray for lived-in waves',
    price: '₹35',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop',
    category: 'styling',
    bestseller: true,
  },
  {
    id: '4',
    name: 'Heat Protectant Spray',
    brand: 'Bumble and bumble',
    description: 'Thermal protection up to 450F',
    price: '₹34',
    image: 'https://images.unsplash.com/photo-1522338242042-2d1c53cf63f3?w=400&h=400&fit=crop',
    category: 'styling',
  },
  {
    id: '5',
    name: 'Vitamin C Serum',
    brand: 'SkinCeuticals',
    description: 'Brightening antioxidant serum',
    price: '₹182',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop',
    category: 'skincare',
    bestseller: true,
  },
  {
    id: '6',
    name: 'Professional Curling Iron',
    brand: 'T3',
    description: '1.25" barrel with digital temperature control',
    price: '₹165',
    image: 'https://images.unsplash.com/photo-1522338242042-2d1c53cf63f3?w=400&h=400&fit=crop',
    category: 'tools',
  },
];

export interface Special {
  id: string;
  title: string;
  description: string;
  discount: string;
  validUntil: string;
  image: string;
  terms?: string;
  featured?: boolean;
}

export const specials: Special[] = [
  {
    id: '1',
    title: 'New Client Special',
    description: 'First-time clients receive 20% off any service',
    discount: '20% OFF',
    validUntil: 'Ongoing',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=400&fit=crop',
    terms: 'Valid for first visit only. Cannot be combined with other offers.',
    featured: true,
  },
  {
    id: '2',
    title: 'Refer a Friend',
    description: 'Both you and your friend receive ₹25 off your next service',
    discount: '₹25 OFF',
    validUntil: 'Ongoing',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=400&fit=crop',
    terms: 'Friend must be a new client. Credit applied after friends visit.',
  },
  {
    id: '3',
    title: 'Bridal Package',
    description: 'Complete bridal beauty package: Hair trial + Wedding day hair + Makeup trial + Wedding day makeup',
    discount: 'SAVE ₹200',
    validUntil: '2025',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop',
    terms: 'Must book all services together. Deposit required.',
    featured: true,
  },
  {
    id: '4',
    title: 'Birthday Glam',
    description: 'Complimentary blowout during your birthday month',
    discount: 'FREE',
    validUntil: 'Your Birthday Month',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&h=400&fit=crop',
    terms: 'Valid ID required. Must be a loyalty member.',
  },
];

export interface GiftCard {
  id: string;
  amount: number;
  popular?: boolean;
}

export const giftCardAmounts: GiftCard[] = [
  { id: '1', amount: 50 },
  { id: '2', amount: 100, popular: true },
  { id: '3', amount: 150 },
  { id: '4', amount: 200 },
  { id: '5', amount: 250 },
  { id: '6', amount: 500 },
];

export interface BridalPackage {
  id: string;
  name: string;
  description: string;
  includes: string[];
  price: string;
  image: string;
  popular?: boolean;
}

export const bridalPackages: BridalPackage[] = [
  {
    id: '1',
    name: 'Bridal Essentials',
    description: 'Everything you need for your wedding day',
    includes: [
      'Hair trial session',
      'Wedding day hair styling',
      'Makeup trial session',
      'Wedding day makeup',
      'Touch-up kit',
    ],
    price: '₹695',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop',
  },
  {
    id: '2',
    name: 'Bridal Luxe',
    description: 'The complete bridal beauty experience',
    includes: [
      'Everything in Bridal Essentials',
      'Engagement photo styling',
      'Rehearsal dinner styling',
      'Lash extensions full set',
      'Bridal facial treatment',
      'Day-of on-location service',
    ],
    price: '₹1,495',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&h=400&fit=crop',
    popular: true,
  },
  {
    id: '3',
    name: 'Bridal Party Package',
    description: 'Pricing per person for bridal party members',
    includes: [
      'Hair styling',
      'Makeup application',
      'Lash application',
      'Touch-up kit',
    ],
    price: '₹295/person',
    image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&h=400&fit=crop',
  },
];

export interface LoyaltyTier {
  name: string;
  pointsRequired: number;
  benefits: string[];
  color: string;
}

export const loyaltyTiers: LoyaltyTier[] = [
  {
    name: 'Glamup',
    pointsRequired: 0,
    benefits: [
      'Earn 1 point per ₹1 spent',
      'Birthday blowout',
      'Early access to specials',
    ],
    color: '#2C4A3E',
  },
  {
    name: 'Rose',
    pointsRequired: 500,
    benefits: [
      'All Glamup benefits',
      'Earn 1.5 points per ₹1',
      '10% off products',
      'Priority booking',
    ],
    color: '#1F352C',
  },
  {
    name: 'Gold',
    pointsRequired: 1500,
    benefits: [
      'All Rose benefits',
      'Earn 2 points per ₹1',
      '15% off products',
      'Complimentary add-on service quarterly',
      'Exclusive events access',
    ],
    color: '#526058',
  },
];

export const navigation = [
  { name: 'Services', href: '/services' },
  { name: 'Team', href: '/team' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Specials', href: '/#specials' },
  { name: 'Gift Cards', href: '/#gift-cards' },
  { name: 'Contact', href: '/contact' },
];
