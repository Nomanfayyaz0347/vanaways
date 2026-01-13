# Layout Cloning Specification for Claude Code

## Objective

Clone the exact visual layout, structure, and styling of https://vanaways.co.uk using Next.js 14+, creating pixel-perfect replicas with placeholder content that can be replaced later with real data from Strapi.

---

## Instructions for Claude Code

### Step 1: Analyze the Website

**Task:** Visit https://vanaways.co.uk and analyze:

1. **Homepage Layout:**
   - Header structure (logo, navigation, contact info)
   - Hero section (layout, CTAs, search bar)
   - Featured sections (deals carousel, manufacturers grid)
   - Content sections (why us, latest news)
   - Footer structure

2. **Van Listing Page:** Visit https://vanaways.co.uk/vans
   - Filter/search component layout
   - Van card design (image, badges, specs, pricing)
   - Grid structure
   - Pagination

3. **Van Detail Page:** Pick any van detail page
   - Image gallery layout
   - Specifications table
   - Pricing section
   - Enquiry form
   - Similar vans section

4. **Other Pages:**
   - Finance pages
   - About page
   - Contact page
   - News/blog listing and detail

### Step 2: Extract Design Specifications

For each page, identify and document:

**Colors:**
- Primary red: `#E31E24` (from their branding)
- Secondary colors
- Background colors
- Text colors
- Border colors

**Typography:**
- Font families (observe from dev tools)
- Font sizes (headings h1-h6, body text, captions)
- Font weights
- Line heights
- Letter spacing

**Spacing:**
- Section padding (top/bottom)
- Container max-width
- Grid gaps
- Component margins
- Internal padding

**Components:**
- Button styles (primary, secondary, sizes)
- Card designs
- Form inputs
- Badges/tags
- Icons used

**Layout Patterns:**
- Grid columns (desktop, tablet, mobile)
- Breakpoints
- Container widths
- Section backgrounds

---

## Implementation Requirements

### 1. Create Component Library First

Before building pages, create reusable components matching their design system:

```typescript
// components/ui/Button.tsx
// Match their button styles exactly:
// - Primary red button with white text
// - Secondary white button with red border
// - Hover states
// - Different sizes (sm, md, lg)
```

```typescript
// components/shared/VanCard.tsx
// Replicate their exact van card design:
// - Image aspect ratio
// - Badge positioning (top-left corner)
// - Specs layout (transmission • fuel • bodytype)
// - Price display format
// - "View Deal" button positioning
// - Hover effect (lift animation)
```

```typescript
// components/layout/Header.tsx
// Clone their header exactly:
// - Logo positioning (left)
// - Navigation menu structure (dropdowns)
// - Top bar (opening times, email, phone)
// - Mobile menu (hamburger)
// - Sticky header behavior
```

### 2. Use Placeholder Content Strategy

**Images:**
```typescript
// Use placeholder services or local placeholder images
const PLACEHOLDER_VAN_IMAGE = '/placeholders/van-placeholder.jpg'
const PLACEHOLDER_LOGO = '/placeholders/logo-placeholder.svg'
const PLACEHOLDER_NEWS = '/placeholders/news-placeholder.jpg'

// Or use services like:
// - https://placehold.co/800x600/png
// - https://via.placeholder.com/800x600
```

**Text Content:**
```typescript
// Use descriptive placeholders that indicate what content goes where
const PLACEHOLDER_TEXT = {
  vanName: '[Van Model Name]',
  vanDescription: '[Van description will go here - pull from Strapi]',
  price: '£XXX.XX',
  manufacturer: '[Manufacturer Name]',
  newsTitle: '[News Article Title]',
  newsExcerpt: '[Article excerpt - first 150 characters]',
}
```

**Structured Placeholder Data:**
```typescript
// Create mock data files that match Strapi structure
// components/data/placeholders.ts

export const PLACEHOLDER_VANS = [
  {
    id: 1,
    name: 'Transit Custom Limited',
    manufacturer: 'Ford',
    monthlyPrice: 289,
    image: '/placeholders/van-1.jpg',
    fuelType: 'Diesel',
    transmission: 'Manual',
    bodyType: 'Panel Van Medium',
    badges: ['Special Offer', 'Fast Delivery'],
  },
  // ... more placeholder vans
]

export const PLACEHOLDER_MANUFACTURERS = [
  {
    id: 1,
    name: 'Ford',
    logo: '/placeholders/ford-logo.svg',
  },
  // ... more manufacturers
]
```

### 3. Page-by-Page Implementation

#### Homepage (`app/page.tsx`)

**Layout Structure to Clone:**

```
┌─────────────────────────────────────────┐
│ Header (sticky)                         │
│ - Logo | Nav Menu | Contact Info        │
├─────────────────────────────────────────┤
│ Hero Section                            │
│ - Large heading                         │
│ - Search/filter bar                     │
│ - CTA buttons                           │
├─────────────────────────────────────────┤
│ Featured Deals Carousel                 │
│ - 4-5 van cards in slider              │
│ - Navigation arrows                     │
├─────────────────────────────────────────┤
│ 3-Column Benefits Section               │
│ - Icon | Heading | Text                 │
├─────────────────────────────────────────┤
│ Manufacturers Grid                      │
│ - Logo grid (6 columns desktop)         │
├─────────────────────────────────────────┤
│ Latest News (3 cards)                   │
├─────────────────────────────────────────┤
│ Reviews Carousel                        │
├─────────────────────────────────────────┤
│ Newsletter Signup                       │
├─────────────────────────────────────────┤
│ Footer                                  │
│ - 4 column layout                       │
│ - Social links                          │
└─────────────────────────────────────────┘
```

**Measurements to Match:**
- Hero height: ~600px (desktop)
- Container max-width: 1400px
- Section padding: 80px top/bottom (desktop), 40px (mobile)
- Grid gap: 24px

**Implementation:**
```typescript
// app/page.tsx
import { PLACEHOLDER_VANS, PLACEHOLDER_NEWS } from '@/lib/data/placeholders'

export default function HomePage() {
  return (
    <main>
      {/* Hero Section - match exact height, bg color, text alignment */}
      <section className="bg-gray-900 text-white py-24 md:py-32">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Brand New Vans, Free Fast Delivery
          </h1>
          <p className="text-xl mb-8">
            We won't be beaten on price or customer service.
          </p>
          <div className="flex gap-4">
            <Button size="lg">Browse Vans</Button>
            <Button variant="outline" size="lg">
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Deals - exact carousel implementation */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Featured Van Deals</h2>
          <Carousel>
            {PLACEHOLDER_VANS.map((van) => (
              <CarouselItem key={van.id}>
                <VanCard van={van} />
              </CarouselItem>
            ))}
          </Carousel>
        </div>
      </section>

      {/* Continue with other sections... */}
    </main>
  )
}
```

#### Van Listing Page (`app/vans/page.tsx`)

**Layout Structure:**

```
┌─────────────────────────────────────────┐
│ Breadcrumbs                             │
├─────────────────────────────────────────┤
│ Vehicle Search Component                │
│ - Make | Model | Type dropdowns         │
│ - Search button                         │
├─────────────────────────────────────────┤
│ Van Grid (3 columns desktop)            │
│ ┌────────┐ ┌────────┐ ┌────────┐      │
│ │ Van 1  │ │ Van 2  │ │ Van 3  │      │
│ └────────┘ └────────┘ └────────┘      │
│ ┌────────┐ ┌────────┐ ┌────────┐      │
│ │ Van 4  │ │ Van 5  │ │ Van 6  │      │
│ └────────┘ └────────┘ └────────┘      │
└─────────────────────────────────────────┘
```

**VanCard Component Specifications:**

```typescript
// components/shared/VanCard.tsx
/**
 * EXACT SPECIFICATIONS FROM VANAWAYS:
 * 
 * Card Dimensions:
 * - Aspect ratio: 4:3 for image
 * - Card border-radius: 8px
 * - Shadow: soft drop shadow
 * 
 * Badges:
 * - Position: top-left, 16px from edges
 * - Background: Semi-transparent or solid color
 * - Font size: 12px
 * - Padding: 4px 8px
 * 
 * Image:
 * - Object-fit: cover
 * - Hover: scale(1.05) with smooth transition
 * 
 * Content Padding: 24px all sides
 * 
 * Title:
 * - Font size: 20px
 * - Font weight: 600
 * - Margin bottom: 8px
 * 
 * Specs Row:
 * - Font size: 14px
 * - Color: gray-600
 * - Separator: • (bullet)
 * - Gap: 16px
 * 
 * Price Section:
 * - "Monthly from" label: 12px, gray-500
 * - Price: 28px, bold, primary color
 * - "+VAT" suffix: 14px, gray-500
 * 
 * Button:
 * - Position: bottom-right
 * - Primary style
 */

export function VanCard({ van }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
    >
      {/* Badges - top-left */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {van.badges?.map((badge) => (
          <Badge key={badge}>{badge}</Badge>
        ))}
      </div>

      {/* Image - 4:3 aspect ratio */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <Image
          src={van.image || '/placeholders/van-placeholder.jpg'}
          alt={van.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Content - 24px padding */}
      <div className="p-6">
        {/* Title - 20px, semibold */}
        <h3 className="text-xl font-semibold mb-2">
          {van.manufacturer} {van.name}
        </h3>

        {/* Specs - 14px, gray-600 */}
        <div className="flex gap-4 text-sm text-gray-600 mb-4">
          <span>{van.transmission}</span>
          <span>•</span>
          <span>{van.fuelType}</span>
          <span>•</span>
          <span>{van.bodyType}</span>
        </div>

        {/* Price & Button */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 mb-1">Monthly from</p>
            <p className="text-2xl font-bold text-primary">
              £{van.monthlyPrice}
              <span className="text-sm font-normal text-gray-500"> +VAT</span>
            </p>
          </div>
          <Button>View Deal</Button>
        </div>
      </div>
    </motion.div>
  )
}
```

#### Van Detail Page (`app/vans/[manufacturer]/[slug]/page.tsx`)

**Layout Structure:**

```
┌─────────────────────────────────────────────────────────┐
│ Breadcrumbs                                             │
├─────────────────────────────────────────────────────────┤
│ ┌─────────────────────┐  ┌───────────────────────────┐ │
│ │                     │  │ Van Name                  │ │
│ │  Image Gallery      │  │ Manufacturer              │ │
│ │  (Main + Thumbs)    │  │                           │ │
│ │                     │  │ Price: £XXX/month         │ │
│ │                     │  │                           │ │
│ │                     │  │ [Make Enquiry Button]     │ │
│ └─────────────────────┘  └───────────────────────────┘ │
├─────────────────────────────────────────────────────────┤
│ Specifications Table                                    │
│ ┌────────────────┬──────────────────────────────────┐  │
│ │ Transmission   │ Manual                           │  │
│ │ Fuel Type      │ Diesel                           │  │
│ │ Load Length    │ 2512mm                           │  │
│ └────────────────┴──────────────────────────────────┘  │
├─────────────────────────────────────────────────────────┤
│ Finance Calculator Widget                               │
├─────────────────────────────────────────────────────────┤
│ Similar Vans (4 cards in grid)                         │
└─────────────────────────────────────────────────────────┘
```

**Implementation Notes:**
- Image gallery: Use a library like `react-image-gallery` or build custom
- Specs table: 2-column layout, alternating row backgrounds
- Calculator: Interactive inputs with real-time calculation (placeholder logic)

#### Header Component (`components/layout/Header.tsx`)

**Exact Structure from Vanaways:**

```typescript
/**
 * HEADER SPECIFICATIONS:
 * 
 * Top Bar (dark background):
 * - Height: 40px
 * - Background: #1A1A1A
 * - Content: Google Rating | Opening Times | Email | Phone
 * - Font size: 14px
 * - Text color: white
 * 
 * Main Header:
 * - Height: 80px
 * - Background: white
 * - Logo: left-aligned, height 50px
 * - Navigation: center/right-aligned
 * - Sticky: yes, with shadow on scroll
 * 
 * Navigation Menu:
 * - Font size: 16px
 * - Font weight: 500
 * - Hover: underline
 * - Mega menu on hover (for "Vans" menu)
 * 
 * Mobile:
 * - Hamburger menu icon (right side)
 * - Slide-in drawer from right
 */

export function Header() {
  return (
    <>
      {/* Top Bar */}
      <div className="bg-[#1A1A1A] text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-6">
              <a href="#" className="flex items-center gap-2">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span>Google Rating 4.8</span>
              </a>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>Opening Times</span>
              </div>
              <a href="mailto:leads@vanaways.co.uk" className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>Email Us</span>
              </a>
              <a href="tel:01174287721" className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>0117 428 7721</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/">
              <Image
                src="/placeholders/logo-placeholder.png"
                alt="Vanaways"
                width={180}
                height={50}
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger>Vans</NavigationMenuTrigger>
                    <NavigationMenuContent>
                      {/* Mega menu content - clone their structure */}
                      <VansMegaMenu />
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                  
                  <NavigationMenuItem>
                    <Link href="/electric">Electric</Link>
                  </NavigationMenuItem>
                  
                  <NavigationMenuItem>
                    <Link href="/finance">Finance</Link>
                  </NavigationMenuItem>
                  
                  {/* ... more menu items */}
                </NavigationMenuList>
              </NavigationMenu>
            </nav>

            {/* Mobile Menu Button */}
            <button className="lg:hidden">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>
    </>
  )
}
```

#### Footer Component (`components/layout/Footer.tsx`)

**Layout Structure:**

```
┌──────────────────────────────────────────────────────┐
│ ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────┐│
│ │ Column 1   │ │ Column 2   │ │ Column 3   │ │Col4││
│ │ Our Company│ │ Finance    │ │ Legal      │ │... ││
│ │ - About Us │ │ - Contract │ │ - Privacy  │ │    ││
│ │ - News     │ │ - Hire     │ │ - Terms    │ │    ││
│ │ - Careers  │ │ - Lease    │ │ - Cookies  │ │    ││
│ └────────────┘ └────────────┘ └────────────┘ └────┘│
├──────────────────────────────────────────────────────┤
│ Partner Logos (horizontal scroll on mobile)         │
├──────────────────────────────────────────────────────┤
│ Copyright © 2025 | Powered by [Company]             │
└──────────────────────────────────────────────────────┘
```

---

## Responsive Design Breakpoints

Match their exact breakpoints:

```typescript
// tailwind.config.ts
theme: {
  screens: {
    'sm': '640px',   // Mobile landscape
    'md': '768px',   // Tablet
    'lg': '1024px',  // Desktop
    'xl': '1280px',  // Large desktop
    '2xl': '1536px', // Extra large
  },
}
```

**Responsive Behavior to Clone:**

1. **Van Grid:**
   - Mobile (< 768px): 1 column
   - Tablet (768px - 1024px): 2 columns
   - Desktop (> 1024px): 3 columns

2. **Header:**
   - Mobile: Hamburger menu
   - Desktop: Full navigation

3. **Hero:**
   - Mobile: Smaller text, stack buttons vertically
   - Desktop: Larger text, horizontal buttons

---

## Color Palette

Extract and document their exact colors:

```typescript
// tailwind.config.ts
colors: {
  primary: {
    DEFAULT: '#E31E24', // Their red
    hover: '#C41A1F',   // Darker on hover
  },
  secondary: {
    DEFAULT: '#1A1A1A', // Dark gray
  },
  gray: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    // ... extract more from their site
  },
}
```

---

## Animation Specifications

Clone their exact animations:

1. **Van Card Hover:**
   ```css
   transform: translateY(-8px);
   transition: all 0.3s ease;
   box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
   ```

2. **Image Zoom on Hover:**
   ```css
   transform: scale(1.05);
   transition: transform 0.5s ease;
   ```

3. **Button Hover:**
   ```css
   background-color: #C41A1F; /* Darker red */
   transition: background-color 0.2s ease;
   ```

---

## Placeholder Data Files

Create comprehensive placeholder data:

```typescript
// lib/data/placeholders.ts

export const PLACEHOLDER_VANS = [
  {
    id: 1,
    name: 'Transit Custom Limited',
    slug: 'transit-custom-limited',
    manufacturer: {
      name: 'Ford',
      slug: 'ford',
      logo: '/placeholders/ford-logo.svg',
    },
    monthlyPrice: 289,
    images: [
      '/placeholders/van-1.jpg',
      '/placeholders/van-1-side.jpg',
      '/placeholders/van-1-interior.jpg',
    ],
    fuelType: 'Diesel',
    transmission: 'Manual',
    bodyType: 'Panel Van Medium',
    loadLength: 2512,
    loadHeight: 1397,
    payload: 1200,
    badges: ['Special Offer', 'Fast Delivery'],
    description: '[Full van description from Strapi will appear here...]',
    specifications: [
      { label: 'Transmission', value: 'Manual' },
      { label: 'Fuel Type', value: 'Diesel' },
      { label: 'Engine', value: '2.0L EcoBlue' },
      { label: 'Body Type', value: 'Panel Van Medium' },
      { label: 'Load Length', value: '2512mm' },
      { label: 'Load Height', value: '1397mm' },
      { label: 'Payload', value: '1200kg' },
    ],
  },
  // ... 20+ more placeholder vans
]

export const PLACEHOLDER_MANUFACTURERS = [
  { id: 1, name: 'Ford', slug: 'ford', logo: '/placeholders/ford-logo.svg' },
  { id: 2, name: 'Mercedes-Benz', slug: 'mercedes-benz', logo: '/placeholders/mercedes-logo.svg' },
  { id: 3, name: 'Volkswagen', slug: 'volkswagen', logo: '/placeholders/vw-logo.svg' },
  { id: 4, name: 'Renault', slug: 'renault', logo: '/placeholders/renault-logo.svg' },
  { id: 5, name: 'Peugeot', slug: 'peugeot', logo: '/placeholders/peugeot-logo.svg' },
  { id: 6, name: 'Citroën', slug: 'citroen', logo: '/placeholders/citroen-logo.svg' },
  { id: 7, name: 'Nissan', slug: 'nissan', logo: '/placeholders/nissan-logo.svg' },
  { id: 8, name: 'Toyota', slug: 'toyota', logo: '/placeholders/toyota-logo.svg' },
  { id: 9, name: 'Vauxhall', slug: 'vauxhall', logo: '/placeholders/vauxhall-logo.svg' },
]

export const PLACEHOLDER_NEWS = [
  {
    id: 1,
    title: '[News Article Title]',
    slug: 'news-article-1',
    excerpt: '[Article excerpt will be pulled from Strapi - approximately 150 characters...]',
    publishedAt: '2025-01-13T10:00:00Z',
    featuredImage: '/placeholders/news-1.jpg',
    author: {
      name: '[Author Name]',
      avatar: '/placeholders/avatar.jpg',
    },
  },
  // ... more news
]

export const PLACEHOLDER_REVIEWS = [
  {
    id: 1,
    name: '[Customer Name]',
    rating: 5,
    date: '01 September 2025',
    text: '[Review text from Strapi will appear here - customer testimonial about their experience...]',
    avatar: '/placeholders/avatar-1.jpg',
  },
  // ... more reviews
]
```

---

## Placeholder Images Strategy

Create a `/public/placeholders/` directory with:

```
public/
└── placeholders/
    ├── van-placeholder.jpg         (800x600, gray with "Van Image" text)
    ├── van-1.jpg to van-20.jpg    (various van placeholders)
    ├── logo-placeholder.png        (200x60, "Logo" text)
    ├── ford-logo.svg to ...       (manufacturer logos)
    ├── news-placeholder.jpg        (800x600, "News Image" text)
    ├── avatar.jpg                  (200x200, generic avatar)
    └── hero-bg.jpg                 (1920x800, hero background)
```

**Online Placeholder Services to Use:**

```typescript
// Option 1: placehold.co
const placeholderUrl = (width: number, height: number, text?: string) => 
  `https://placehold.co/${width}x${height}/EEE/999?text=${text || 'Image'}`

// Option 2: Use local placeholder generator
// Create a simple gray rectangle with centered text
```

---

## Development Process for Claude Code

### Phase 1: Setup & Foundation
1. ✅ Initialize Next.js 14+ with TypeScript
2. ✅ Install all dependencies
3. ✅ Configure Tailwind with exact colors
4. ✅ Create placeholder data files
5. ✅ Set up file structure

### Phase 2: Core Components
1. ✅ Header component (exact clone)
2. ✅ Footer component (exact clone)
3. ✅ VanCard component (pixel-perfect)
4. ✅ Button variants
5. ✅ Form components
6. ✅ Badge component

### Phase 3: Pages (in order)
1. ✅ Homepage
   - Hero section
   - Featured deals carousel
   - Benefits section
   - Manufacturers grid
   - Latest news
   - Newsletter signup

2. ✅ Van Listing Page
   - Search/filter component
   - Van grid
   - Pagination

3. ✅ Van Detail Page
   - Image gallery
   - Specs table
   - Enquiry form
   - Similar vans

4. ✅ Other Pages
   - Contact
   - Finance pages
   - About
   - News listing/detail

### Phase 4: Polish
1. ✅ Responsive design (test all breakpoints)
2. ✅ Animations (hover effects, transitions)
3. ✅ Loading states
4. ✅ Error states
5. ✅ Accessibility (ARIA labels, keyboard navigation)

---

## Testing Checklist

After cloning each page, verify:

- ✅ Matches original layout visually (side-by-side comparison)
- ✅ Responsive on all breakpoints (mobile, tablet, desktop)
- ✅ All animations/transitions work
- ✅ Hover states match
- ✅ Typography matches (sizes, weights, spacing)
- ✅ Colors match exactly
- ✅ Spacing matches (margins, padding)
- ✅ All placeholder images display correctly
- ✅ All placeholder text is clearly marked

---

## Comments for Future Content Population

Add clear comments in code indicating where real data will come from:

```typescript
// app/page.tsx
export default function HomePage() {
  // TODO: Replace with Strapi API call
  // const vans = await getStrapiVans({ featured: true, limit: 5 })
  const vans = PLACEHOLDER_VANS.slice(0, 5)

  return (
    <main>
      <section>
        {/* TODO: Pull from Strapi "Homepage Hero" single type */}
        <h1>Brand New Vans, Free Fast Delivery</h1>
        
        {/* TODO: Replace with real van data from Strapi */}
        <VanCarousel vans={vans} />
      </section>
    </main>
  )
}
```

---

## Final Deliverable

At the end, you should have:

1. ✅ Pixel-perfect layout replicas of all main pages
2. ✅ Fully responsive design (mobile, tablet, desktop)
3. ✅ All placeholder content clearly marked
4. ✅ Reusable component library matching their design system
5. ✅ Ready to connect to Strapi (all data structures prepared)
6. ✅ Production-ready code quality
7. ✅ Detailed comments showing where real data plugs in

---

## Next Steps After Layout Clone

Once layouts are complete with placeholders:

1. **Connect to Strapi:**
   - Replace PLACEHOLDER_VANS with getStrapiVans()
   - Replace PLACEHOLDER_NEWS with getStrapiNews()
   - Update image URLs to use Strapi media URLs

2. **Add Real Images:**
   - Upload real van photos to Strapi
   - Upload manufacturer logos
   - Upload team photos, news images, etc.

3. **Populate Content:**
   - Add van descriptions in Strapi
   - Write news articles
   - Add guide content
   - Configure SEO metadata

4. **Test Everything:**
   - Verify all images load
   - Test all links
   - Validate forms
   - Check SEO tags

---

## Important Notes

- **Exact Visual Match**: The goal is pixel-perfect cloning of layouts
- **Placeholder Strategy**: All content should be replaceable via Strapi
- **Comments**: Extensive comments explaining what goes where
- **Flexibility**: Structure should accommodate real content easily
- **Professional Quality**: Production-ready code, not prototype

This spec ensures Claude Code can build a complete, visually accurate clone of Vanaways with all the infrastructure ready to plug in real data from Strapi later.
