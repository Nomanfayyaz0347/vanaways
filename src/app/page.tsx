import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { VanCard } from '@/components/shared/VanCard'
import { Star, Truck, Package, RefreshCw, Calendar } from 'lucide-react'
import {
  PLACEHOLDER_VANS,
  PLACEHOLDER_MANUFACTURERS,
  PLACEHOLDER_NEWS,
  PLACEHOLDER_REVIEWS,
  VALUE_PROPOSITIONS
} from '@/lib/data/placeholders'

// TODO: Replace with Strapi API calls
// const featuredVans = await getStrapiVans({ featured: true, limit: 5 })
// const manufacturers = await getStrapiManufacturers()
// const latestNews = await getStrapiNews({ limit: 3 })
// const reviews = await getStrapiReviews({ limit: 4 })

export default function Home() {
  const featuredVans = PLACEHOLDER_VANS.slice(0, 5)
  const manufacturers = PLACEHOLDER_MANUFACTURERS
  const latestNews = PLACEHOLDER_NEWS
  const reviews = PLACEHOLDER_REVIEWS

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">Rated 4.8/5 on Google</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Brand New Vans, Free Fast Delivery
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300">
              We won't be beaten on price or customer service
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/vans">
                <Button size="lg" className="w-full sm:w-auto bg-[#E31E24] hover:bg-[#C41A1F] text-white text-lg px-8 py-6">
                  Browse Vans
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-gray-900">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Vans Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Featured Van Deals</h2>
            <Link href="/vans" className="text-[#E31E24] hover:text-[#C41A1F] font-medium">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredVans.map((van) => (
              <VanCard key={van.id} van={van} />
            ))}
          </div>
        </div>
      </section>

      {/* Value Propositions Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {VALUE_PROPOSITIONS.map((item) => {
              const IconComponent = item.icon === 'truck' ? Truck :
                                   item.icon === 'package' ? Package :
                                   item.icon === 'refresh-cw' ? RefreshCw : Star

              return (
                <div key={item.id} className="text-center">
                  <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-[#E31E24] rounded-full">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Manufacturers Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Browse by Manufacturer
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {manufacturers.map((manufacturer) => (
              <Link
                key={manufacturer.id}
                href={`/vans/${manufacturer.slug}`}
                className="bg-white rounded-lg p-8 flex items-center justify-center hover:shadow-lg transition-shadow border border-gray-200"
              >
                <Image
                  src={manufacturer.logo}
                  alt={manufacturer.name}
                  width={160}
                  height={80}
                  className="w-full h-auto"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Latest News</h2>
            <Link href="/news" className="text-[#E31E24] hover:text-[#C41A1F] font-medium">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestNews.map((article) => (
              <Link key={article.id} href={`/news/${article.slug}`} className="group">
                <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="relative aspect-[16/10] bg-gray-200">
                    <Image
                      src={article.featuredImage}
                      alt={article.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(article.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-900 group-hover:text-[#E31E24] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 line-clamp-2">{article.excerpt}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            What Our Customers Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white rounded-lg p-6 shadow-md">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 text-sm">{review.text}</p>
                <div className="flex items-center gap-3">
                  <Image
                    src={review.avatar}
                    alt={review.name}
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                  <div>
                    <p className="font-semibold text-sm text-gray-900">{review.name}</p>
                    <p className="text-xs text-gray-500">{review.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-[#E31E24] to-[#C41A1F] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Stay Updated with Latest Van Deals
            </h2>
            <p className="text-xl mb-8 text-white/90">
              Subscribe to our newsletter for exclusive offers and news
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <Button type="submit" size="lg" className="bg-white text-[#E31E24] hover:bg-gray-100 px-8">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}
