import Image from 'next/image'
import { Star } from 'lucide-react'
import type { Review } from '@/lib/data/placeholders'

interface ReviewCardProps {
  review: Review
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300 flex-shrink-0 w-full h-full flex flex-col">
      {/* Avatar and User Info */}
      <div className="flex items-center gap-3 mb-4">
        <div className="relative w-12 h-12 flex-shrink-0">
          <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
            {review.name.split(' ').map(n => n[0]).join('')}
          </div>
        </div>
        <div>
          <p className="font-semibold text-sm text-gray-900">{review.name}</p>
          <p className="text-xs text-gray-500">{review.date}</p>
        </div>
      </div>

      {/* Star Rating */}
      <div className="flex items-center gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`w-5 h-5 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-200 text-gray-200'}`}
          />
        ))}
      </div>

      {/* Review Text */}
      <p className="text-gray-700 text-sm leading-relaxed line-clamp-4 flex-1">
        {review.text}
      </p>
    </div>
  )
}
