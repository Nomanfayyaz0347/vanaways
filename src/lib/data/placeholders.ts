// src/lib/data/placeholders.ts

/**
 * PLACEHOLDER DATA
 * This file contains mock data matching Strapi structure.
 * TODO: Replace all placeholders with real Strapi API calls
 */

export const PLACEHOLDER_VANS = [
  {
    id: 1,
    attributes: {
      name: 'Transit Custom Limited',
      slug: 'transit-custom-limited',
      description: '[Van description from Strapi]',
      monthlyPrice: 289,
      fuelType: 'Diesel',
      transmission: 'Manual',
      bodyType: 'Panel Van Medium',
      loadLength: 2512,
      loadHeight: 1397,
      badges: ['Special Offer', 'Fast Delivery'],
      images: {
        data: [
          {
            attributes: {
              url: '/placeholders/van-1.jpg',
            },
          },
        ],
      },
      manufacturer: {
        data: {
          attributes: {
            name: 'Ford',
            slug: 'ford',
          },
        },
      },
    },
  },
  // TODO: Add 20+ more placeholder vans
]

export const PLACEHOLDER_MANUFACTURERS = [
  { id: 1, name: 'Ford', slug: 'ford', logo: '/placeholders/ford.svg' },
  { id: 2, name: 'Mercedes-Benz', slug: 'mercedes-benz', logo: '/placeholders/mercedes.svg' },
  { id: 3, name: 'Volkswagen', slug: 'volkswagen', logo: '/placeholders/vw.svg' },
  // TODO: Add more manufacturers
]

export const PLACEHOLDER_NEWS = [
  {
    id: 1,
    attributes: {
      title: '[News Article Title]',
      slug: 'news-article-1',
      excerpt: '[Article excerpt from Strapi...]',
      publishedAt: '2025-01-13',
      featuredImage: {
        data: {
          attributes: {
            url: '/placeholders/news-1.jpg',
          },
        },
      },
      author: {
        data: {
          attributes: {
            name: '[Author Name]',
          },
        },
      },
    },
  },
  // TODO: Add more news
]