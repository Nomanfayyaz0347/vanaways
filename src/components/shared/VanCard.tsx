'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { Van } from '@/lib/data/placeholders'

interface VanCardProps {
  van: Van
}

export function VanCard({ van }: VanCardProps) {
  return (
    <div className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
      {/* Image Section */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        {/* Badges - top-left */}
        {van.badges && van.badges.length > 0 && (
          <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
            {van.badges.map((badge) => (
              <Badge 
                key={badge} 
                className="bg-[#E31E24] text-white hover:bg-[#C41A1F] shadow-md"
              >
                {badge}
              </Badge>
            ))}
          </div>
        )}

        {/* Van Image */}
        <Image
          src={van.images[0]}
          alt={`${van.manufacturer.name} ${van.name}`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Content Section */}
      <div className="p-6">
        {/* Title */}
        <h3 className="text-xl font-semibold mb-2 text-gray-900">
          {van.manufacturer.name} {van.name}
        </h3>

        {/* Specifications */}
        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600 mb-4">
          <span>{van.transmission}</span>
          <span>•</span>
          <span>{van.fuelType}</span>
          <span>•</span>
          <span>{van.bodyType}</span>
        </div>

        {/* Price and CTA */}
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs text-gray-500 mb-1">Monthly from</p>
            <p className="text-2xl font-bold text-[#E31E24]">
              £{van.monthlyPrice}
              <span className="text-sm font-normal text-gray-500"> +VAT</span>
            </p>
          </div>
          <Link href={`/vans/${van.manufacturer.slug}/${van.slug}`}>
            <Button className="bg-[#E31E24] hover:bg-[#C41A1F] text-white">
              View Deal
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
