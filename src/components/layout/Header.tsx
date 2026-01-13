'use client'

import Link from 'next/link'
import { Star, Clock, Mail, Phone, Menu, X, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      {/* Top Bar - Dark background with contact info */}
      <div className="bg-[#1a1a1a] text-white py-2 text-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Google Rating - Left */}
            <div className="flex items-center gap-2">
              <span className="text-gray-300">Google Rating</span>
              <span className="font-semibold">4.8</span>
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>

            {/* Contact Info - Right */}
            <div className="hidden md:flex items-center gap-6">
              <button className="flex items-center gap-2 hover:text-gray-300 transition-colors">
                <Clock className="w-4 h-4" />
                <span>Opening Times</span>
              </button>
              <a href="mailto:leads@vanaways.co.uk" className="flex items-center gap-2 hover:text-gray-300 transition-colors">
                <Mail className="w-4 h-4" />
                <span>Email Us</span>
              </a>
              <a href="tel:01172054178" className="flex items-center gap-2 hover:text-gray-300 transition-colors">
                <Phone className="w-4 h-4" />
                <span>0117 205 4178</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header - Blue navigation */}
      <header className="bg-[#3B5998] shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <span className="text-white font-bold text-2xl tracking-tight">
                    <span className="text-[#E31E24]">V</span>anaways
                  </span>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              <Link href="/vans" className="text-white hover:text-gray-200 font-medium transition-colors flex items-center gap-1">
                Vans
                <ChevronDown className="w-4 h-4" />
              </Link>
              <Link href="/electric" className="text-white hover:text-gray-200 font-medium transition-colors flex items-center gap-1">
                Electric
                <ChevronDown className="w-4 h-4" />
              </Link>
              <Link href="/van-fleet" className="text-white hover:text-gray-200 font-medium transition-colors">
                Van Fleet
              </Link>
              <Link href="/parcel-vans" className="text-white hover:text-gray-200 font-medium transition-colors">
                Parcel Vans
              </Link>
              <Link href="/finance" className="text-white hover:text-gray-200 font-medium transition-colors flex items-center gap-1">
                Finance
                <ChevronDown className="w-4 h-4" />
              </Link>
              <Link href="/part-exchange" className="text-white hover:text-gray-200 font-medium transition-colors">
                Part Exchange
              </Link>
              <Link href="/guides" className="text-white hover:text-gray-200 font-medium transition-colors flex items-center gap-1">
                Guides
                <ChevronDown className="w-4 h-4" />
              </Link>
              <Link href="/news" className="text-white hover:text-gray-200 font-medium transition-colors">
                News
              </Link>
              <Link href="/about" className="text-white hover:text-gray-200 font-medium transition-colors flex items-center gap-1">
                About Us
                <ChevronDown className="w-4 h-4" />
              </Link>
              <Link href="/contact" className="text-white hover:text-gray-200 font-medium transition-colors">
                Contact
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-white" />
              ) : (
                <Menu className="w-6 h-6 text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-3">
              <Link href="/vans" className="text-white hover:text-gray-200 font-medium py-2">
                Vans
              </Link>
              <Link href="/electric" className="text-white hover:text-gray-200 font-medium py-2">
                Electric
              </Link>
              <Link href="/van-fleet" className="text-white hover:text-gray-200 font-medium py-2">
                Van Fleet
              </Link>
              <Link href="/parcel-vans" className="text-white hover:text-gray-200 font-medium py-2">
                Parcel Vans
              </Link>
              <Link href="/finance" className="text-white hover:text-gray-200 font-medium py-2">
                Finance
              </Link>
              <Link href="/part-exchange" className="text-white hover:text-gray-200 font-medium py-2">
                Part Exchange
              </Link>
              <Link href="/guides" className="text-white hover:text-gray-200 font-medium py-2">
                Guides
              </Link>
              <Link href="/news" className="text-white hover:text-gray-200 font-medium py-2">
                News
              </Link>
              <Link href="/about" className="text-white hover:text-gray-200 font-medium py-2">
                About Us
              </Link>
              <Link href="/contact" className="text-white hover:text-gray-200 font-medium py-2">
                Contact
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
