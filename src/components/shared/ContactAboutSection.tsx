import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function ContactAboutSection() {
  return (
    <section className="py-0 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 max-w-6xl mx-auto overflow-hidden rounded-lg shadow-lg">
          {/* Get in Touch - Blue Section */}
          <div className="relative bg-[#3B5998] text-white p-12 lg:p-16 flex flex-col justify-center min-h-[400px]">
            {/* Decorative circles */}
            <div className="absolute top-8 right-8 w-32 h-32 border-4 border-dashed border-white/20 rounded-full" />
            <div className="absolute bottom-8 right-16 w-20 h-20 border-4 border-dashed border-white/20 rounded-full" />
            
            {/* Content */}
            <div className="relative z-10 max-w-md">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Get in Touch</h2>
              <p className="text-white/90 mb-8 leading-relaxed">
                With hundreds of brand new fuel powered and electric vans in stock, 
                we have plenty of options to choose from for a range of different 
                budgets and preferences.
              </p>
              <Link href="/contact">
                <Button 
                  size="lg"
                  className="bg-[#E31E24] hover:bg-[#C41A1F] text-white px-8 py-6 rounded-full font-semibold"
                >
                  CONTACT US
                </Button>
              </Link>
            </div>

            {/* Person Image - Right Side */}
            <div className="absolute bottom-0 right-0 hidden lg:block">
              <div className="relative w-64 h-80">
                {/* Placeholder for person image */}
                <div className="absolute bottom-0 right-0 w-48 h-72 bg-gradient-to-t from-blue-600/40 to-transparent rounded-t-full" />
              </div>
            </div>
          </div>

          {/* Who We Are - Dark Section */}
          <div className="relative bg-gray-900 text-white p-12 lg:p-16 flex flex-col justify-center min-h-[400px]">
            {/* Decorative elements */}
            <div className="absolute top-8 left-8 w-32 h-32 border-4 border-dashed border-[#E31E24]/30 rounded-full" />
            <div className="absolute bottom-8 left-16 w-20 h-20 border-4 border-dashed border-[#E31E24]/30 rounded-full" />
            
            {/* Content */}
            <div className="relative z-10 max-w-md">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Who We Are</h2>
              <p className="text-white/90 mb-8 leading-relaxed">
                We're not your standard van dealer. Offering brand new vans, we're 
                here to make the van making and purchase Simple, Convenient and 
                Affordable for all.
              </p>
              <Link href="/about">
                <Button 
                  size="lg"
                  className="bg-[#E31E24] hover:bg-[#C41A1F] text-white px-8 py-6 rounded-full font-semibold"
                >
                  ABOUT US
                </Button>
              </Link>
            </div>

            {/* Person Image - Right Side */}
            <div className="absolute bottom-0 right-0 hidden lg:block">
              <div className="relative w-64 h-80">
                {/* Placeholder for person image */}
                <div className="absolute bottom-0 right-0 w-48 h-72 bg-gradient-to-t from-gray-800/40 to-transparent rounded-t-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
