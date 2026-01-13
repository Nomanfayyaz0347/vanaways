import Link from 'next/link'
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'
import Image from 'next/image'

export function Footer() {
  return (
    <footer className="bg-[#1c1f23] text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Column 1: Our Company */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Company</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-[#E31E24] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-gray-300 hover:text-[#E31E24] transition-colors">
                  News
                </Link>
              </li>
              <li>
                <Link href="/team" className="text-gray-300 hover:text-[#E31E24] transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-gray-300 hover:text-[#E31E24] transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-[#E31E24] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Finance Options */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Finance</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/finance/contract-hire" className="text-gray-300 hover:text-[#E31E24] transition-colors">
                  Contract Hire
                </Link>
              </li>
              <li>
                <Link href="/finance/lease-purchase" className="text-gray-300 hover:text-[#E31E24] transition-colors">
                  Lease Purchase
                </Link>
              </li>
              <li>
                <Link href="/finance/hire-purchase" className="text-gray-300 hover:text-[#E31E24] transition-colors">
                  Hire Purchase
                </Link>
              </li>
              <li>
                <Link href="/finance/business-loan" className="text-gray-300 hover:text-[#E31E24] transition-colors">
                  Business Loan
                </Link>
              </li>
              <li>
                <Link href="/finance/calculator" className="text-gray-300 hover:text-[#E31E24] transition-colors">
                  Finance Calculator
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Legal</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/privacy-policy" className="text-gray-300 hover:text-[#E31E24] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="text-gray-300 hover:text-[#E31E24] transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="text-gray-300 hover:text-[#E31E24] transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/complaints" className="text-gray-300 hover:text-[#E31E24] transition-colors">
                  Complaints Procedure
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Get In Touch</h3>
            <ul className="space-y-3 text-gray-300">
              <li>
                <a href="tel:01174287721" className="hover:text-[#E31E24] transition-colors">
                  0117 428 7721
                </a>
              </li>
              <li>
                <a href="mailto:leads@vanaways.co.uk" className="hover:text-[#E31E24] transition-colors">
                  leads@vanaways.co.uk
                </a>
              </li>
              <li className="pt-2">
                <p className="text-sm">Opening Hours:</p>
                <p className="text-sm">Mon-Fri: 9am - 6pm</p>
                <p className="text-sm">Sat: 9am - 5pm</p>
                <p className="text-sm">Sun: Closed</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Partner Logos */}
        <div className="border-t border-gray-700 pt-8 mb-8">
          <h3 className="text-sm font-semibold mb-4 text-center text-gray-400">Our Partners</h3>
          <div className="flex flex-wrap items-center justify-center gap-8">
            <div className="text-gray-500 text-xs px-4 py-2 border border-gray-700 rounded">BVRLA</div>
            <div className="text-gray-500 text-xs px-4 py-2 border border-gray-700 rounded">LeasePlan</div>
            <div className="text-gray-500 text-xs px-4 py-2 border border-gray-700 rounded">BNP Paribas</div>
            <div className="text-gray-500 text-xs px-4 py-2 border border-gray-700 rounded">Alphabet</div>
            <div className="text-gray-500 text-xs px-4 py-2 border border-gray-700 rounded">Arval</div>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="flex items-center justify-center gap-6 mb-8">
          <a href="#" className="text-gray-400 hover:text-[#E31E24] transition-colors" aria-label="Facebook">
            <Facebook className="w-5 h-5" />
          </a>
          <a href="#" className="text-gray-400 hover:text-[#E31E24] transition-colors" aria-label="Twitter">
            <Twitter className="w-5 h-5" />
          </a>
          <a href="#" className="text-gray-400 hover:text-[#E31E24] transition-colors" aria-label="Instagram">
            <Instagram className="w-5 h-5" />
          </a>
          <a href="#" className="text-gray-400 hover:text-[#E31E24] transition-colors" aria-label="LinkedIn">
            <Linkedin className="w-5 h-5" />
          </a>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} Vanaways. All rights reserved.</p>
          <p className="mt-2">Company Registration No: 12345678 | VAT No: GB123456789</p>
        </div>
      </div>
    </footer>
  )
}
