'use client'

import Link from 'next/link'
import { Star, Clock, Mail, Phone, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      {/* Top Bar - Dark background with contact info */}
      <div className="bg-[#1c1f23] text-white py-2 text-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <a href="#" className="flex items-center gap-2 hover:text-[#E31E24] transition-colors">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="hidden sm:inline">Google Rating 4.8</span>
              </a>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <button className="flex items-center gap-2 hover:text-[#E31E24] transition-colors">
                <Clock className="w-4 h-4" />
                <span>Opening Times</span>
              </button>
              <a href="mailto:leads@vanaways.co.uk" className="flex items-center gap-2 hover:text-[#E31E24] transition-colors">
                <Mail className="w-4 h-4" />
                <span>Email Us</span>
              </a>
              <a href="tel:01174287721" className="flex items-center gap-2 hover:text-[#E31E24] transition-colors">
                <Phone className="w-4 h-4" />
                <span>0117 428 7721</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header - Sticky navigation */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <div className="bg-[#E31E24] px-6 py-3 rounded">
                <span className="text-white font-bold text-2xl">VANAWAYS</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <Link href="/vans" className="text-gray-700 hover:text-[#E31E24] font-medium transition-colors">
                Vans
              </Link>
              <Link href="/electric" className="text-gray-700 hover:text-[#E31E24] font-medium transition-colors">
                Electric
              </Link>
              <Link href="/van-fleet" className="text-gray-700 hover:text-[#E31E24] font-medium transition-colors">
                Van Fleet
              </Link>
              <Link href="/parcel-vans" className="text-gray-700 hover:text-[#E31E24] font-medium transition-colors">
                Parcel Vans
              </Link>
              <Link href="/finance" className="text-gray-700 hover:text-[#E31E24] font-medium transition-colors">
                Finance
              </Link>
              <Link href="/part-exchange" className="text-gray-700 hover:text-[#E31E24] font-medium transition-colors">
                Part Exchange
              </Link>
              <Link href="/guides" className="text-gray-700 hover:text-[#E31E24] font-medium transition-colors">
                Guides
              </Link>
              <Link href="/news" className="text-gray-700 hover:text-[#E31E24] font-medium transition-colors">
                News
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-[#E31E24] font-medium transition-colors">
                About Us
              </Link>
            </nav>

            {/* CTA Button - Desktop */}
            <div className="hidden lg:block">
              <Button className="bg-[#E31E24] hover:bg-[#C41A1F] text-white">
                Get a Quote
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-700" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
              <Link href="/vans" className="text-gray-700 hover:text-[#E31E24] font-medium py-2">
                Vans
              </Link>
              <Link href="/electric" className="text-gray-700 hover:text-[#E31E24] font-medium py-2">
                Electric
              </Link>
              <Link href="/van-fleet" className="text-gray-700 hover:text-[#E31E24] font-medium py-2">
                Van Fleet
              </Link>
              <Link href="/parcel-vans" className="text-gray-700 hover:text-[#E31E24] font-medium py-2">
                Parcel Vans
              </Link>
              <Link href="/finance" className="text-gray-700 hover:text-[#E31E24] font-medium py-2">
                Finance
              </Link>
              <Link href="/part-exchange" className="text-gray-700 hover:text-[#E31E24] font-medium py-2">
                Part Exchange
              </Link>
              <Link href="/guides" className="text-gray-700 hover:text-[#E31E24] font-medium py-2">
                Guides
              </Link>
              <Link href="/news" className="text-gray-700 hover:text-[#E31E24] font-medium py-2">
                News
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-[#E31E24] font-medium py-2">
                About Us
              </Link>
              <div className="pt-4 border-t border-gray-200">
                <Button className="w-full bg-[#E31E24] hover:bg-[#C41A1F] text-white">
                  Get a Quote
                </Button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
