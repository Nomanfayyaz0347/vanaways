'use client'

import Link from 'next/link'
import { getCloudinaryUrl } from '@/lib/cloudinary'
import { TopBar } from './TopBar'
import { Navbar } from './Navbar'
import { MobileMenu } from './MobileMenu'
import { useState, useRef } from 'react'
import { usePathname } from 'next/navigation'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()
  const isHome = pathname === '/'

  return (
    <>
      <header className={`site-header ${isHome ? 'site-header--home' : ''}`} id="navbar">
        <TopBar />

        <div className="nav wrapper ctr">
          <div className={`nav-container inner ${mobileMenuOpen ? 'active is-active' : ''}`} ref={navRef} suppressHydrationWarning={true}>
            <Link className="logo" href="/">
              <img src={isHome ? getCloudinaryUrl("/themes/vanaways/img/logos/vanaways-red-reverse.png") : getCloudinaryUrl("/themes/vanaways/img/logos/logo.png")} alt="Vanaways" />
            </Link>

            {/* Pass false to mobileMenuOpen to disable legacy mobile menu styles while keeping the setter for route change logic */}
            <Navbar mobileMenuOpen={false} setMobileMenuOpen={setMobileMenuOpen} />

            <ul className="nav-toggles inline-list layout">
              <li className="nav-toggles__nav">
                {/* Dummy hidden element to satisfy legacy script looking for #hamburger */}
                <div id="hamburger" style={{ display: 'none' }} />
                <button
                  className={`hamburger hamburger--slider mobile-nav ${mobileMenuOpen ? 'active is-active' : ''}`}
                  id="mobile-menu-trigger"
                  type="button"
                  aria-label="Menu"
                  aria-controls="navigation"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  suppressHydrationWarning={true}
                >
                  <span className="hamburger-box">
                    <span className="hamburger-inner"></span>
                  </span>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </header>
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  )
}
