import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function VanCategoriesSection() {
  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* New Van Sales */}
          <div className="relative bg-[#3B5998] text-white rounded-lg overflow-hidden min-h-[320px] group hover:shadow-xl transition-shadow">
            {/* Decorative elements */}
            <div className="absolute top-4 right-4 w-24 h-24 border-2 border-dashed border-white/20 rounded-full" />
            <div className="absolute bottom-8 left-8 w-16 h-16 border-2 border-dashed border-white/20 rounded-full" />
            
            {/* Content */}
            <div className="relative z-10 p-8 flex flex-col h-full">
              <h3 className="text-2xl lg:text-3xl font-bold mb-4">New Van Sales</h3>
              <p className="text-white/90 mb-6 flex-1">
                Get the cheapest new van deals in the UK. We offer new van sales including a full range of options from all the leading manufacturers
              </p>
              <Link href="/vans">
                <Button 
                  size="lg"
                  className="bg-[#E31E24] hover:bg-[#C41A1F] text-white px-6 py-6 rounded-full font-semibold w-fit"
                >
                  READ MORE
                </Button>
              </Link>
            </div>

            {/* Van Image */}
            <div className="absolute bottom-0 right-0 w-48 h-32 opacity-80">
              <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-t from-blue-700/30 to-transparent" />
            </div>
          </div>

          {/* Electric Vans */}
          <div className="relative bg-gray-900 text-white rounded-lg overflow-hidden min-h-[320px] group hover:shadow-xl transition-shadow">
            {/* Decorative elements - Green theme for electric */}
            <div className="absolute top-4 left-4 w-20 h-20 border-2 border-dashed border-green-400/30 rounded-full" />
            <div className="absolute bottom-12 right-8 w-32 h-32 border-2 border-dashed border-green-400/30 rounded-full" />
            
            {/* Content */}
            <div className="relative z-10 p-8 flex flex-col h-full">
              <h3 className="text-2xl lg:text-3xl font-bold mb-4">Electric Vans</h3>
              <p className="text-white/90 mb-6 flex-1">
                If you're looking for new electric van deals, look no further. We're proud to offer the cheapest fully electric van offers on the market
              </p>
              <Link href="/electric-vans">
                <Button 
                  size="lg"
                  className="bg-[#E31E24] hover:bg-[#C41A1F] text-white px-6 py-6 rounded-full font-semibold w-fit"
                >
                  ELECTRIC VANS
                </Button>
              </Link>
            </div>

            {/* Van Image with green accent */}
            <div className="absolute bottom-0 right-0 w-48 h-32 opacity-80">
              <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-t from-green-500/20 to-transparent" />
            </div>
          </div>

          {/* Van Fleet */}
          <div className="relative bg-[#3B5998] text-white rounded-lg overflow-hidden min-h-[320px] group hover:shadow-xl transition-shadow">
            {/* Decorative elements */}
            <div className="absolute top-8 right-4 w-28 h-28 border-2 border-dashed border-white/20 rounded-full" />
            <div className="absolute bottom-4 left-4 w-20 h-20 border-2 border-dashed border-white/20 rounded-full" />
            
            {/* Content */}
            <div className="relative z-10 p-8 flex flex-col h-full">
              <h3 className="text-2xl lg:text-3xl font-bold mb-4">Van Fleet</h3>
              <p className="text-white/90 mb-6 flex-1">
                Take a look through our range of quality used vans and read more in order to learn more about our vans and rental policies
              </p>
              <Link href="/van-fleet">
                <Button 
                  size="lg"
                  className="bg-[#E31E24] hover:bg-[#C41A1F] text-white px-6 py-6 rounded-full font-semibold w-fit"
                >
                  VAN FLEET
                </Button>
              </Link>
            </div>

            {/* Van Images */}
            <div className="absolute bottom-0 right-0 w-48 h-32 opacity-80">
              <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-t from-blue-700/30 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
