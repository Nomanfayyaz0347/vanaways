import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import type { Manufacturer } from '@/lib/data/placeholders'

interface ManufacturersGridProps {
  manufacturers: Manufacturer[]
}

export function ManufacturersGrid({ manufacturers }: ManufacturersGridProps) {
  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#0047AB]">
          Van Manufacturers
        </h2>
        
        {/* Manufacturers Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4 mb-8 max-w-6xl mx-auto">
          {manufacturers.slice(0, 8).map((manufacturer) => (
            <Link
              key={manufacturer.id}
              href={`/vans/${manufacturer.slug}`}
              className="bg-white rounded-lg p-4 flex flex-col items-center justify-center hover:shadow-lg transition-shadow border border-gray-200 group"
            >
              <div className="h-16 flex items-center justify-center mb-3">
                <Image
                  src={manufacturer.logo}
                  alt={manufacturer.name}
                  width={80}
                  height={40}
                  className="w-auto h-auto max-h-12 object-contain grayscale group-hover:grayscale-0 transition-all"
                />
              </div>
              <p className="text-xs text-gray-900 font-semibold text-center mb-1">
                {manufacturer.name}
              </p>
              <p className="text-xs text-gray-500">5 Models</p>
            </Link>
          ))}
        </div>

        {/* Browse All Button */}
        <div className="flex justify-center">
          <Link href="/vans">
            <Button 
              size="lg" 
              className="bg-[#E31E24] hover:bg-[#C41A1F] text-white px-8 py-6 rounded-full font-semibold"
            >
              BROWSE ALL MANUFACTURERS
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
