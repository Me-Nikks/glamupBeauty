export const siteConfig = {
  name: 'Luxe Beauty Lounge',
  tagline: 'Where Beauty Meets Artistry',
  description: 'Experience luxury beauty services in an elegant, relaxing atmosphere. From precision cuts to flawless color, our expert stylists create looks that inspire confidence.',
  phone: '(555) 234-5678',
  email: 'hello@luxebeautylounge.com',
  address: {
    street: '456 Glamour Avenue',
    suite: 'Suite 200',
    city: 'Beverly Hills',
    state: 'CA',
    zip: '90210',
  },
  hours: {
    monday: '10:00 AM - 7:00 PM',
    tuesday: '10:00 AM - 7:00 PM',
    wednesday: '10:00 AM - 8:00 PM',
    thursday: '10:00 AM - 8:00 PM',
    friday: '9:00 AM - 8:00 PM',
    saturday: '9:00 AM - 6:00 PM',
    sunday: 'Closed',
  },
  social: {
    instagram: 'https://instagram.com/luxebeautylounge',
    facebook: 'https://facebook.com/luxebeautylounge',
    pinterest: 'https://pinterest.com/luxebeautylounge',
    tiktok: 'https://tiktok.com/@luxebeautylounge',
  },
  bookingUrl: 'https://booking.luxebeautylounge.com',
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
  services: ServiceItem[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    slug: 'hair-cuts-styling',
    name: 'Hair Cuts & Styling',
    description: 'Precision cuts and expert styling tailored to enhance your unique features and lifestyle.',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=600&fit=crop',
    services: [
      {
        name: 'Signature Haircut',
        description: 'Consultation, shampoo, precision cut, and blowout',
        price: '$85+',
        duration: '60 min',
      },
      {
        name: 'Luxe Blowout',
        description: 'Shampoo, conditioning treatment, and styled blowout',
        price: '$65',
        duration: '45 min',
      },
      {
        name: 'Bang Trim',
        description: 'Quick bang maintenance between cuts',
        price: '$20',
        duration: '15 min',
      },
      {
        name: 'Updo & Special Occasion',
        description: 'Elegant styling for weddings, galas, and events',
        price: '$120+',
        duration: '75 min',
      },
      {
        name: 'Bridal Hair Trial',
        description: 'Consultation and trial run for your wedding day look',
        price: '$150',
        duration: '90 min',
      },
      {
        name: "Children's Cut",
        description: 'Haircut for children 12 and under',
        price: '$45',
        duration: '30 min',
      },
    ],
  },
  {
    slug: 'hair-color',
    name: 'Hair Color',
    description: 'From subtle dimension to bold transformation, our colorists create stunning, healthy color.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&h=600&fit=crop',
    services: [
      {
        name: 'Single Process Color',
        description: 'All-over color for gray coverage or color change',
        price: '$95+',
        duration: '90 min',
      },
      {
        name: 'Partial Highlights',
        description: 'Face-framing highlights or partial foils',
        price: '$145+',
        duration: '120 min',
      },
      {
        name: 'Full Highlights',
        description: 'Full head of foil highlights',
        price: '$195+',
        duration: '150 min',
      },
      {
        name: 'Balayage',
        description: 'Hand-painted, sun-kissed dimension',
        price: '$225+',
        duration: '180 min',
      },
      {
        name: 'Color Correction',
        description: 'Corrective color services - consultation required',
        price: '$200+/hr',
        duration: 'Varies',
      },
      {
        name: 'Gloss Treatment',
        description: 'Adds shine and tones to enhance your color',
        price: '$55',
        duration: '30 min',
      },
    ],
  },
  {
    slug: 'hair-treatments',
    name: 'Hair Treatments',
    description: 'Restore, repair, and rejuvenate your hair with our luxurious treatment menu.',
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=800&h=600&fit=crop',
    services: [
      {
        name: 'Deep Conditioning',
        description: 'Intensive moisture treatment for dry, damaged hair',
        price: '$45',
        duration: '30 min',
      },
      {
        name: 'Keratin Smoothing',
        description: 'Reduces frizz and adds shine for 3-4 months',
        price: '$350+',
        duration: '180 min',
      },
      {
        name: 'Scalp Treatment',
        description: 'Detoxifying and nourishing scalp therapy',
        price: '$65',
        duration: '45 min',
      },
      {
        name: 'Olaplex Bond Repair',
        description: 'Repairs broken hair bonds for stronger hair',
        price: '$75',
        duration: '45 min',
      },
      {
        name: 'Hair Botox',
        description: 'Smoothing treatment without formaldehyde',
        price: '$275+',
        duration: '150 min',
      },
    ],
  },
  {
    slug: 'nails',
    name: 'Nail Services',
    description: 'Pamper your hands and feet with our meticulous nail artistry.',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&h=600&fit=crop',
    services: [
      {
        name: 'Classic Manicure',
        description: 'Nail shaping, cuticle care, massage, and polish',
        price: '$35',
        duration: '30 min',
      },
      {
        name: 'Luxe Spa Manicure',
        description: 'Extended treatment with mask, hot towels, and massage',
        price: '$55',
        duration: '45 min',
      },
      {
        name: 'Gel Manicure',
        description: 'Long-lasting gel polish application',
        price: '$50',
        duration: '45 min',
      },
      {
        name: 'Classic Pedicure',
        description: 'Foot soak, exfoliation, nail care, and polish',
        price: '$55',
        duration: '45 min',
      },
      {
        name: 'Luxe Spa Pedicure',
        description: 'Deluxe treatment with paraffin and extended massage',
        price: '$85',
        duration: '75 min',
      },
      {
        name: 'Nail Art',
        description: 'Custom designs per nail',
        price: '$5+/nail',
        duration: 'Varies',
      },
    ],
  },
  {
    slug: 'makeup',
    name: 'Makeup Artistry',
    description: 'From everyday glamour to red carpet ready, our artists enhance your natural beauty.',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&h=600&fit=crop',
    services: [
      {
        name: 'Everyday Glam',
        description: 'Polished, natural makeup application',
        price: '$75',
        duration: '45 min',
      },
      {
        name: 'Special Occasion',
        description: 'Event-ready makeup with lashes',
        price: '$95',
        duration: '60 min',
      },
      {
        name: 'Bridal Makeup',
        description: 'Long-lasting, photo-perfect bridal look',
        price: '$175',
        duration: '90 min',
      },
      {
        name: 'Bridal Trial',
        description: 'Consultation and trial for your wedding day',
        price: '$125',
        duration: '75 min',
      },
      {
        name: 'Makeup Lesson',
        description: 'One-on-one tutorial with personalized tips',
        price: '$150',
        duration: '90 min',
      },
      {
        name: 'Lash Application',
        description: 'Strip lash application',
        price: '$25',
        duration: '15 min',
      },
    ],
  },
  {
    slug: 'lashes-brows',
    name: 'Lashes & Brows',
    description: 'Frame your face with perfectly shaped brows and luscious lashes.',
    image: 'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=800&h=600&fit=crop',
    services: [
      {
        name: 'Brow Shaping',
        description: 'Expert wax or tweeze to perfect your arch',
        price: '$28',
        duration: '20 min',
      },
      {
        name: 'Brow Tint',
        description: 'Semi-permanent color for fuller-looking brows',
        price: '$25',
        duration: '15 min',
      },
      {
        name: 'Brow Lamination',
        description: 'Trendy brushed-up brow look lasting 6-8 weeks',
        price: '$75',
        duration: '45 min',
      },
      {
        name: 'Lash Lift',
        description: 'Natural lash perm for lifted, curled lashes',
        price: '$85',
        duration: '60 min',
      },
      {
        name: 'Lash Lift & Tint',
        description: 'Lift with added color for dramatic effect',
        price: '$110',
        duration: '75 min',
      },
      {
        name: 'Classic Lash Extensions',
        description: 'Full set of individual lash extensions',
        price: '$195',
        duration: '120 min',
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
  instagram?: string;
  yearsExperience: number;
  portfolio: string[];
}

export const stylists: Stylist[] = [
  {
    slug: 'isabella-rose',
    name: 'Isabella Rose',
    title: 'Founder & Master Stylist',
    bio: 'With over 15 years of experience in the beauty industry, Isabella founded Luxe Beauty Lounge with a vision of creating a sanctuary where artistry meets relaxation. She has trained with top colorists in Milan and New York, bringing world-class techniques to every client.',
    specialties: ['Balayage', 'Color Correction', 'Bridal Styling', 'Precision Cuts'],
    image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=600&h=800&fit=crop',
    instagram: '@isabellacreates',
    yearsExperience: 15,
    portfolio: [
      'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=600&fit=crop',
    ],
  },
  {
    slug: 'marcus-chen',
    name: 'Marcus Chen',
    title: 'Senior Colorist',
    bio: 'Marcus is renowned for his ability to create dimensional, natural-looking color that complements each clients skin tone and lifestyle. His expertise in both classic and avant-garde techniques has made him a favorite among clients seeking transformation.',
    specialties: ['Dimensional Color', 'Vivid Colors', 'Highlights', 'Gray Blending'],
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop',
    instagram: '@marcuscolorbar',
    yearsExperience: 10,
    portfolio: [
      'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1522337094846-8a818192de1f?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=600&h=600&fit=crop',
    ],
  },
  {
    slug: 'sophia-martinez',
    name: 'Sophia Martinez',
    title: 'Lead Makeup Artist',
    bio: 'Sophias artistry has graced fashion weeks, editorial shoots, and countless brides special days. Her approach emphasizes enhancing natural beauty while creating looks that photograph flawlessly and last all day.',
    specialties: ['Bridal Makeup', 'Editorial', 'Airbrush', 'Contouring'],
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&h=800&fit=crop',
    instagram: '@sophiaglam',
    yearsExperience: 8,
    portfolio: [
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1515688594390-b649af70d282?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&h=600&fit=crop',
    ],
  },
  {
    slug: 'aiden-brooks',
    name: 'Aiden Brooks',
    title: 'Stylist & Texture Expert',
    bio: 'Aiden specializes in working with all hair textures, from tight coils to flowing waves. His dedication to continuing education ensures he stays current with the latest techniques for healthy, beautiful hair of every type.',
    specialties: ['Natural Hair', 'Curl Specialist', 'Protective Styles', 'Precision Cuts'],
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&h=800&fit=crop',
    instagram: '@aidencuts',
    yearsExperience: 7,
    portfolio: [
      'https://images.unsplash.com/photo-1522337094846-8a818192de1f?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1605980776566-0427bb5e3e57?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1534180477871-5d6cc81f3920?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=600&h=600&fit=crop',
    ],
  },
  {
    slug: 'emma-wright',
    name: 'Emma Wright',
    title: 'Nail Artist',
    bio: 'Emma transforms nails into miniature works of art. With formal training in fine arts and nail technology, she brings a unique creative perspective to every manicure, from elegant French tips to intricate nail art.',
    specialties: ['Nail Art', 'Gel Extensions', 'Spa Treatments', 'Nail Health'],
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&h=800&fit=crop',
    instagram: '@emmacreates',
    yearsExperience: 6,
    portfolio: [
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1571290274554-6a2eaa771e5f?w=600&h=600&fit=crop',
    ],
  },
  {
    slug: 'luna-kim',
    name: 'Luna Kim',
    title: 'Lash & Brow Specialist',
    bio: 'Luna is our dedicated lash and brow expert, certified in multiple lash extension techniques and microblading. Her meticulous attention to detail and artistic eye create frames that enhance every face.',
    specialties: ['Lash Extensions', 'Brow Lamination', 'Lash Lifts', 'Brow Shaping'],
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&h=800&fit=crop',
    instagram: '@lunalashes',
    yearsExperience: 5,
    portfolio: [
      'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&h=600&fit=crop',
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
}

export const galleryItems: GalleryItem[] = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=800&h=800&fit=crop',
    category: 'hair',
    stylist: 'Isabella Rose',
    description: 'Elegant bridal updo with soft waves',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=800&h=800&fit=crop',
    category: 'color',
    stylist: 'Marcus Chen',
    description: 'Sun-kissed balayage on brunette base',
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&h=800&fit=crop',
    category: 'color',
    stylist: 'Marcus Chen',
    description: 'Dimensional blonde highlights',
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&h=800&fit=crop',
    category: 'makeup',
    stylist: 'Sophia Martinez',
    description: 'Glamorous evening makeup look',
  },
  {
    id: '5',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&h=800&fit=crop',
    category: 'nails',
    stylist: 'Emma Wright',
    description: 'French tip nail art with gold accents',
  },
  {
    id: '6',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=800&fit=crop',
    category: 'hair',
    stylist: 'Aiden Brooks',
    description: 'Precision bob cut with soft layers',
  },
  {
    id: '7',
    image: 'https://images.unsplash.com/photo-1515688594390-b649af70d282?w=800&h=800&fit=crop',
    category: 'makeup',
    stylist: 'Sophia Martinez',
    description: 'Natural bridal glow',
  },
  {
    id: '8',
    image: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800&h=800&fit=crop',
    category: 'color',
    stylist: 'Marcus Chen',
    description: 'Vivid rose gold transformation',
  },
  {
    id: '9',
    image: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=800&h=800&fit=crop',
    category: 'nails',
    stylist: 'Emma Wright',
    description: 'Minimalist geometric nail art',
  },
  {
    id: '10',
    image: 'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=800&h=800&fit=crop',
    category: 'lashes',
    stylist: 'Luna Kim',
    description: 'Volume lash extensions',
  },
  {
    id: '11',
    image: 'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=800&h=800&fit=crop',
    category: 'hair',
    stylist: 'Isabella Rose',
    description: 'Cascading curls for special occasion',
  },
  {
    id: '12',
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=800&h=800&fit=crop',
    category: 'color',
    stylist: 'Marcus Chen',
    description: 'Platinum blonde transformation',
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
    stylist: 'Marcus Chen',
    service: 'Full Highlights + Balayage',
  },
  {
    id: '2',
    before: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=800&fit=crop',
    after: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&h=800&fit=crop',
    description: 'Frizzy, damaged hair restored with keratin treatment and fresh color',
    stylist: 'Isabella Rose',
    service: 'Keratin Smoothing + Gloss',
  },
  {
    id: '3',
    before: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&h=800&fit=crop',
    after: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&h=800&fit=crop',
    description: 'Everyday look transformed into red carpet glamour',
    stylist: 'Sophia Martinez',
    service: 'Special Occasion Makeup',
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
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Jennifer Adams',
    text: 'Isabella completely transformed my hair! I came in with years of box dye damage and left with the most beautiful, healthy blonde. The entire experience felt like a spa day. I will never go anywhere else.',
    rating: 5,
    service: 'Color Correction',
    stylist: 'Isabella Rose',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
  },
  {
    id: '2',
    name: 'Michelle Torres',
    text: "My wedding day makeup was absolutely flawless. Sophia understood exactly what I wanted and created a look that lasted all day and photographed beautifully. I felt like the most beautiful version of myself.",
    rating: 5,
    service: 'Bridal Makeup',
    stylist: 'Sophia Martinez',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
  },
  {
    id: '3',
    name: 'David Park',
    text: 'Finally found a salon that knows how to work with Asian hair! Marcus gave me the most natural-looking highlights that have gotten so many compliments. Professional, talented, and great attention to detail.',
    rating: 5,
    service: 'Highlights',
    stylist: 'Marcus Chen',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
  },
  {
    id: '4',
    name: 'Aaliyah Williams',
    text: "Aiden is a curl whisperer! He understood my hair texture immediately and gave me the best cut I've ever had. My curls have never looked this defined and healthy. Worth every penny!",
    rating: 5,
    service: 'Signature Haircut',
    stylist: 'Aiden Brooks',
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&h=200&fit=crop',
  },
  {
    id: '5',
    name: 'Rachel Kim',
    text: 'My lash extensions from Luna are perfect every time. Natural-looking but glamorous, and they last so well. The application is comfortable and she is so gentle. I recommend her to everyone!',
    rating: 5,
    service: 'Classic Lash Extensions',
    stylist: 'Luna Kim',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop',
  },
  {
    id: '6',
    name: 'Stephanie Cole',
    text: 'Emma created the most stunning nail art for my engagement party. She is a true artist! The attention to detail was incredible and they lasted for weeks. Cannot wait to go back for my wedding!',
    rating: 5,
    service: 'Nail Art',
    stylist: 'Emma Wright',
    image: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=200&h=200&fit=crop',
  },
];

export const instagramPosts = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=400&fit=crop',
    likes: 234,
    link: 'https://instagram.com/p/example1',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=400&fit=crop',
    likes: 456,
    link: 'https://instagram.com/p/example2',
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&h=400&fit=crop',
    likes: 321,
    link: 'https://instagram.com/p/example3',
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&h=400&fit=crop',
    likes: 198,
    link: 'https://instagram.com/p/example4',
  },
  {
    id: '5',
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=400&h=400&fit=crop',
    likes: 567,
    link: 'https://instagram.com/p/example5',
  },
  {
    id: '6',
    image: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=400&h=400&fit=crop',
    likes: 289,
    link: 'https://instagram.com/p/example6',
  },
];

export const navigation = [
  { name: 'Services', href: '/services' },
  { name: 'Team', href: '/team' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];
