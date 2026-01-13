# Project Context for Claude Code

## Current State
- Next.js 14 initialized with App Router
- TypeScript enabled
- Tailwind CSS configured
- Shadcn/UI installed
- Dependencies installed

## Your Mission
Clone https://vanaways.co.uk layouts with placeholder content.

## Current Task
Build the homepage first, then proceed to other pages.

## Available Tools
- Shadcn/UI components (button, card, carousel, etc.)
- Framer Motion for animations
- Lucide React for icons
- Tailwind CSS for styling

## What NOT to do
- Don't connect to real APIs yet (we'll do that later)
- Don't fetch from Strapi yet (use placeholders)
- Don't use Pages Router (we're using App Router)
- Don't use inline styles (use Tailwind)

## Placeholder Data Location
All mock data goes in: `src/lib/data/placeholders.ts`

## Testing Process
After each component:
1. Run `npm run dev`
2. Check http://localhost:3000
3. Test mobile responsive
4. Verify matches original site

## Priority Order
1. Header + Footer
2. Homepage
3. Van listing page
4. Van detail page
5. Other pages

## Placeholder Images
For van images, use: https://placehold.co/800x600/e5e5e5/666666?text=Van+Image
For logos, use: https://placehold.co/200x60/ffffff/000000?text=Logo
For news, use: https://placehold.co/800x600/e5e5e5/666666?text=News