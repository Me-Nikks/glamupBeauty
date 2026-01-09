# Beauty/Salon Website Template

A glamorous, elegant Next.js 15 website template designed for hair salons, nail salons, beauty bars, makeup artists, and barbershops. Built with React 19, Tailwind CSS, Framer Motion, and Lucide React icons.

## Demo Business: Luxe Beauty Lounge

This template comes pre-configured with demo content for "Luxe Beauty Lounge" - a luxury beauty salon based in Beverly Hills, CA. All content is easily customizable through the configuration file.

## Features

- **Modern Stack**: Next.js 15 App Router, React 19, TypeScript
- **Elegant Design**: Rose gold, blush pink, black, and white color palette
- **Responsive**: Fully responsive design for all screen sizes
- **Animated**: Smooth animations powered by Framer Motion
- **SEO Ready**: Optimized metadata and semantic HTML
- **Booking System**: Multi-step booking widget with service, stylist, and time selection
- **Gallery**: Filterable portfolio gallery with lightbox
- **Before/After**: Interactive image comparison slider
- **Testimonials**: Auto-rotating testimonial carousel
- **Instagram Feed**: Placeholder Instagram integration

## Pages

1. **Home** (`/`) - Hero, services preview, stylists, gallery, testimonials, booking CTA
2. **Services** (`/services`) - Full service menu with categories and pricing
3. **Service Detail** (`/services/[slug]`) - Individual service category with pricing
4. **Team** (`/team`) - Meet the stylists/artists
5. **Team Member** (`/team/[slug]`) - Individual stylist portfolio
6. **Gallery** (`/gallery`) - Work gallery and before/after transformations
7. **Book** (`/book`) - Multi-step booking widget
8. **About** (`/about`) - Salon story and philosophy
9. **Contact** (`/contact`) - Location, hours, and contact form

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Clone or copy this template:
```bash
cd ft-template-beauty
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

### Site Configuration

All site content is centralized in `lib/config.ts`. Update this file to customize:

- **Salon name and tagline**
- **Contact information** (phone, email, address)
- **Business hours**
- **Social media links**
- **Services and pricing**
- **Team members/stylists**
- **Gallery images**
- **Testimonials**

```typescript
// lib/config.ts
export const siteConfig = {
  name: 'Your Salon Name',
  tagline: 'Your Tagline Here',
  phone: '(555) 123-4567',
  email: 'hello@yoursalon.com',
  // ... more settings
};
```

### Color Palette

The color scheme is defined in `tailwind.config.ts`. The template uses:

- **Primary**: Rose/Pink tones (`primary-50` to `primary-950`)
- **Rose Gold**: Accent color (`rose-gold-50` to `rose-gold-950`)
- **Blush**: Soft pink (`blush-50` to `blush-950`)
- **Neutrals**: `cream`, `champagne`, `charcoal`, `noir`

To change colors, update the `colors` object in the Tailwind config.

### Fonts

The template uses Google Fonts:
- **Playfair Display** - Headings (serif)
- **Lato** - Body text (sans-serif)

Fonts are configured in `app/layout.tsx` using Next.js font optimization.

### Images

Demo images are sourced from Unsplash. Replace the image URLs in `lib/config.ts` with your own images. The template supports:

- Remote images (Unsplash, your CDN)
- Local images in the `/public` folder

## Project Structure

```
ft-template-beauty/
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── book/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── gallery/
│   │   └── page.tsx
│   ├── services/
│   │   ├── [slug]/
│   │   │   └── page.tsx
│   │   └── page.tsx
│   ├── team/
│   │   ├── [slug]/
│   │   │   └── page.tsx
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── booking/
│   │   └── booking-widget.tsx
│   ├── layout/
│   │   ├── navbar.tsx
│   │   └── footer.tsx
│   ├── sections/
│   │   ├── hero.tsx
│   │   ├── services-menu.tsx
│   │   ├── stylists-grid.tsx
│   │   ├── portfolio-gallery.tsx
│   │   ├── before-after.tsx
│   │   ├── testimonials.tsx
│   │   └── instagram-feed.tsx
│   └── ui/
│       ├── button.tsx
│       ├── card.tsx
│       └── container.tsx
├── lib/
│   └── config.ts
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
├── postcss.config.js
└── package.json
```

## Components

### UI Components

- **Button**: Multiple variants (primary, secondary, outline, ghost, rose)
- **Card**: Flexible card component with variants
- **Container**: Responsive container with size options

### Layout Components

- **Navbar**: Fixed navbar with scroll effects, mobile menu
- **Footer**: Multi-column footer with hours and social links

### Section Components

- **Hero**: Full-screen hero with image background
- **ServicesMenu**: Expandable service categories with pricing
- **StylistsGrid**: Team member cards with hover effects
- **PortfolioGallery**: Filterable image gallery with lightbox
- **BeforeAfter**: Interactive before/after image comparison
- **Testimonials**: Carousel with auto-advance
- **InstagramFeed**: Placeholder social media integration

### Booking Components

- **BookingWidget**: Multi-step booking flow
- **BookingCTA**: Call-to-action section

## Integrating Real Booking

The booking widget is a UI demo. To add real booking functionality:

1. **Third-party integration**: Connect to services like Square Appointments, Vagaro, Acuity, or Fresha
2. **Custom backend**: Build an API to handle appointments
3. **Update the booking widget** to submit data to your backend

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Deploy

### Other Platforms

Build the production version:
```bash
npm run build
npm run start
```

## License

This template is free to use for personal and commercial projects.

## Support

For customization requests or support, contact [your email/website].
