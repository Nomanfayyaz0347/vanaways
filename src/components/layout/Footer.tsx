import Link from 'next/link'
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Phone, Mail, Star } from 'lucide-react'
import Image from 'next/image'

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Column 1: Logo, Follow Us, Contact */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="mb-6">
              <Link href="/">
                <Image
                  src="/logo.svg"
                  alt="Vanaways"
                  width={160}
                  height={40}
                  className="h-10 w-auto"
                />
              </Link>
            </div>

            {/* Follow Us */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-[#0047AB] mb-3">Follow Us</h3>
              <div className="flex gap-3">
                <a
                  href="https://facebook.com/vanaways"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 flex items-center justify-center bg-[#3b5998] text-white rounded hover:opacity-80 transition-opacity"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://twitter.com/vanaways"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 flex items-center justify-center bg-[#1DA1F2] text-white rounded hover:opacity-80 transition-opacity"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com/company/vanaways"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 flex items-center justify-center bg-[#0077b5] text-white rounded hover:opacity-80 transition-opacity"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://instagram.com/vanaways"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 flex items-center justify-center bg-[#E4405F] text-white rounded hover:opacity-80 transition-opacity"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://youtube.com/vanaways"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 flex items-center justify-center bg-[#FF0000] text-white rounded hover:opacity-80 transition-opacity"
                  aria-label="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Contact */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-[#0047AB] mb-3">Contact</h3>
              <p className="text-sm text-gray-600 mb-3">
                Get in touch via phone, email, or live chat with one of our advisors
              </p>
              <div className="space-y-2">
                <a
                  href="tel:01172053416"
                  className="flex items-center gap-2 text-sm text-gray-700 hover:text-[#E31E24] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>0117 205 3416</span>
                </a>
                <a
                  href="mailto:info@vanaways.co.uk"
                  className="flex items-center gap-2 text-sm text-gray-700 hover:text-[#E31E24] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Us</span>
                </a>
              </div>
            </div>

            {/* Google Rating */}
            <div className="flex items-center gap-2">
              <Image
                src="/google-icon.svg"
                alt="Google"
                width={24}
                height={24}
                className="w-6 h-6"
              />
              <div>
                <div className="text-xs text-gray-600">Google Rating</div>
                <div className="flex items-center gap-1">
                  <span className="text-sm font-semibold">5.0</span>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#FFC107] text-[#FFC107]" />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Our Company */}
          <div>
            <h3 className="text-sm font-semibold text-[#0047AB] mb-4">Our Company</h3>
            <ul className="space-y-2.5">
              <li>
                <Link href="/about" className="text-sm text-gray-600 hover:text-[#E31E24] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-sm text-gray-600 hover:text-[#E31E24] transition-colors">
                  Latest News
                </Link>
              </li>
              <li>
                <Link href="/team" className="text-sm text-gray-600 hover:text-[#E31E24] transition-colors">
                  Join Our Team
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="text-sm text-gray-600 hover:text-[#E31E24] transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-gray-600 hover:text-[#E31E24] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Finance */}
          <div>
            <h3 className="text-sm font-semibold text-[#0047AB] mb-4">Finance</h3>
            <ul className="space-y-2.5">
              <li>
                <Link href="/finance/contract-hire" className="text-sm text-gray-600 hover:text-[#E31E24] transition-colors">
                  Contract Hire
                </Link>
              </li>
              <li>
                <Link href="/finance/finance-lease" className="text-sm text-gray-600 hover:text-[#E31E24] transition-colors">
                  Finance Lease
                </Link>
              </li>
              <li>
                <Link href="/finance/hire-purchase" className="text-sm text-gray-600 hover:text-[#E31E24] transition-colors">
                  Hire Purchase
                </Link>
              </li>
              <li>
                <Link href="/finance/outright-purchase" className="text-sm text-gray-600 hover:text-[#E31E24] transition-colors">
                  Outright Purchase
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal */}
          <div>
            <h3 className="text-sm font-semibold text-[#0047AB] mb-4">Legal</h3>
            <ul className="space-y-2.5">
              <li>
                <Link href="/legal/sustainability" className="text-sm text-gray-600 hover:text-[#E31E24] transition-colors">
                  Our Commitment to Sustainability
                </Link>
              </li>
              <li>
                <Link href="/legal/initial-disclosure" className="text-sm text-gray-600 hover:text-[#E31E24] transition-colors">
                  Initial Disclosure
                </Link>
              </li>
              <li>
                <Link href="/legal/information-notice" className="text-sm text-gray-600 hover:text-[#E31E24] transition-colors">
                  Information Notice
                </Link>
              </li>
              <li>
                <Link href="/legal/complaints" className="text-sm text-gray-600 hover:text-[#E31E24] transition-colors">
                  Complaint Procedure
                </Link>
              </li>
              <li>
                <Link href="/legal/privacy-policy" className="text-sm text-gray-600 hover:text-[#E31E24] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/legal/cookie-policy" className="text-sm text-gray-600 hover:text-[#E31E24] transition-colors">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Partner Logos */}
        <div className="border-t border-gray-200 pt-8 mb-8">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            <Image
              src="/partners/bvrla.svg"
              alt="BVRLA"
              width={80}
              height={40}
              className="h-10 w-auto grayscale hover:grayscale-0 transition-all"
            />
            <Image
              src="/partners/ww.svg"
              alt="W&W"
              width={80}
              height={40}
              className="h-10 w-auto grayscale hover:grayscale-0 transition-all"
            />
            <Image
              src="/partners/bnp-paribas.svg"
              alt="BNP Paribas"
              width={80}
              height={40}
              className="h-10 w-auto grayscale hover:grayscale-0 transition-all"
            />
            <Image
              src="/partners/motability.svg"
              alt="Motability"
              width={80}
              height={40}
              className="h-10 w-auto grayscale hover:grayscale-0 transition-all"
            />
            <Image
              src="/partners/mobilize.svg"
              alt="Mobilize"
              width={80}
              height={40}
              className="h-10 w-auto grayscale hover:grayscale-0 transition-all"
            />
            <Image
              src="/partners/lex-autolease.svg"
              alt="LEX Autolease"
              width={80}
              height={40}
              className="h-10 w-auto grayscale hover:grayscale-0 transition-all"
            />
            <Image
              src="/partners/ald-automotive.svg"
              alt="ALD Automotive"
              width={80}
              height={40}
              className="h-10 w-auto grayscale hover:grayscale-0 transition-all"
            />
            <Image
              src="/partners/ogier-brothers.svg"
              alt="Ogier Brothers"
              width={80}
              height={40}
              className="h-10 w-auto grayscale hover:grayscale-0 transition-all"
            />
          </div>
        </div>

        {/* Regulatory Information */}
        <div className="border-t border-gray-200 pt-6 text-xs text-gray-500 space-y-2">
          <p>
            Vanaways UK Ltd is authorised and regulated by the Financial Conduct Authority (FRN 826595).
          </p>
          <p className="font-semibold">
            Vanaways (UK) Limited is a Credit Broker not a Lender
          </p>
          <p>
            Vanaways UK Ltd is a company registered in England and Wales.
          </p>
          <p>
            Company Reg: 11515878
          </p>
          <p>
            VAT registration number: 332 9915 7s
          </p>
          <p>
            Registered offices: c/o Harmer Slater, Eddis Office Park, Swan Green, Bristol, BS30 0DD
          </p>
          <p>
            BVRLA Member No.: 7609
          </p>
          <p className="pt-2">
            Finance is Subject to status. Offers may be withdrawn, are available for a limited period only and cannot be used in conjunction with this offer. We work with a number of carefully selected finance providers who may be able to offer you finance for your purchase.
          </p>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-200 mt-6 pt-6 text-center">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <p>Copyright © {new Date().getFullYear()} Vanaways</p>
            <p>
              Powered by Audiofire x{' '}
              <a
                href="https://webgenius.co.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E31E24] hover:underline"
              >
                WEB<span className="font-bold">GENIUS</span>
              </a>
              {' '}product
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
