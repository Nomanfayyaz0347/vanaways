'use client'

import React from 'react'
import { FeaturedVanDeals } from '@/components/home/FeaturedVanDeals'
import { ReviewsSlider } from '@/components/home/reviews/ReviewsSlider'
import { HeroSection } from '@/components/home/HeroSection'
import { USPSection } from '@/components/home/USPSection'
import { NavStripSection } from '@/components/home/NavStripSection'
import { BlogSection } from '@/components/home/blog/BlogSection'
import { ManufacturerSection } from '@/components/home/manufacturer/ManufacturerSection'
import { ContactAboutSection } from '@/components/home/ContactAboutSection'



export default function Home() {
  return (
    <div id="page">
      <div className="body">
        <HeroSection />
        <FeaturedVanDeals />
        <USPSection />
        <NavStripSection />
        <BlogSection />
        <ManufacturerSection />
        <ContactAboutSection />
        <ReviewsSlider />
      </div>
    </div>
  )
}
