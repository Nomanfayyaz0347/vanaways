'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { Star } from 'lucide-react'
import { ReviewCard } from './ReviewCard'
import type { Review } from '@/lib/data/placeholders'

interface ReviewsSectionProps {
  reviews: Review[]
}

export function ReviewsSection({ reviews }: ReviewsSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const autoSlideInterval = useRef<NodeJS.Timeout | null>(null)

  // Always show 3 cards at a time on desktop, 2 on tablet, 1 on mobile
  const getCardsPerView = () => {
    if (typeof window === 'undefined') return 3
    if (window.innerWidth >= 1024) return 3 // lg screens - always 3
    if (window.innerWidth >= 640) return 2  // sm/md screens - 2 cards
    return 1 // mobile - 1 card
  }

  const [cardsPerView, setCardsPerView] = useState(3)

  useEffect(() => {
    const handleResize = () => {
      setCardsPerView(getCardsPerView())
    }

    handleResize() // Set initial value
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Auto-slide functionality
  const startAutoSlide = () => {
    autoSlideInterval.current = setInterval(() => {
      setCurrentIndex((prev) => {
        const maxIndex = Math.max(0, reviews.length - cardsPerView)
        return prev >= maxIndex ? 0 : prev + 1
      })
    }, 4000) // Change slide every 4 seconds
  }

  const stopAutoSlide = () => {
    if (autoSlideInterval.current) {
      clearInterval(autoSlideInterval.current)
      autoSlideInterval.current = null
    }
  }

  useEffect(() => {
    startAutoSlide()
    return () => stopAutoSlide()
  }, [cardsPerView, reviews.length])

  // Handle manual navigation
  const handleDotClick = (index: number) => {
    stopAutoSlide()
    setCurrentIndex(index)
    // Restart auto-slide after manual interaction
    setTimeout(() => startAutoSlide(), 1000)
  }

  const maxIndex = Math.max(0, reviews.length - cardsPerView)
  const cardWidthPercentage = 100 / cardsPerView

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#0047AB]">
          Vanaways Reviews
        </h2>

        {/* Reviews Carousel */}
        <div 
          className="relative overflow-hidden mb-8"
          onMouseEnter={stopAutoSlide}
          onMouseLeave={startAutoSlide}
        >
          <div
            ref={containerRef}
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * cardWidthPercentage}%)`,
              gap: '24px'
            }}
          >
            {reviews.map((review) => (
              <div
                key={review.id}
                style={{
                  minWidth: `calc(${cardWidthPercentage}% - ${(24 * (cardsPerView - 1)) / cardsPerView}px)`,
                  maxWidth: `calc(${cardWidthPercentage}% - ${(24 * (cardsPerView - 1)) / cardsPerView}px)`,
                  minHeight: '280px'
                }}
              >
                <ReviewCard review={review} />
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentIndex === index
                  ? 'w-8 bg-[#E31E24]'
                  : 'w-2 bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Google Rating Summary */}
        <div className="flex flex-col items-center justify-center gap-3">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <p className="text-gray-700 text-sm">
            <span className="font-semibold">4.8</span> out of 5 from <span className="font-semibold">473 reviews</span>
          </p>
          {/* Google Logo */}
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 92 30" className="w-[92px] h-[30px] mt-2">
            <path fill="#4285F4" d="M42.984 11.955c0-1.138-.097-2.233-.278-3.284H31.46v6.21h6.464c-.278 1.477-1.122 2.73-2.392 3.57v3.03h3.875c2.267-2.086 3.574-5.152 3.574-8.792z"/>
            <path fill="#34A853" d="M31.46 26.842c3.237 0 5.952-1.072 7.936-2.912l-3.875-3.03c-1.073.718-2.448 1.142-4.061 1.142-3.124 0-5.768-2.11-6.713-4.946h-4.002v3.128c1.975 3.923 6.034 6.618 10.715 6.618z"/>
            <path fill="#FBBC04" d="M24.747 17.096a7.32 7.32 0 0 1 0-4.696V9.272h-4.002a12.302 12.302 0 0 0 0 11.05l4.002-3.128z"/>
            <path fill="#EA4335" d="M31.46 6.058c1.759 0 3.338.604 4.58 1.79l3.436-3.437C37.404 2.39 34.692.908 31.46.908c-4.681 0-8.74 2.695-10.715 6.618l4.002 3.128c.945-2.84 3.589-4.946 6.713-4.946z"/>
          </svg>
        </div>
      </div>
    </section>
  )
}
