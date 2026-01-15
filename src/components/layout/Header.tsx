'use client'

import Link from 'next/link'
import { TopBar } from './TopBar'
import { Navbar } from './Navbar'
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
              <img src={isHome ? "/themes/vanaways/img/logos/vanaways-red-reverse.png" : "/themes/vanaways/img/logos/logo.png"} alt="Vanaways" />
            </Link>

            <Navbar mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />

            <ul className="nav-toggles inline-list layout">
              <li className="nav-toggles__nav">
                <button
                  className={`hamburger hamburger--slider mobile-nav ${mobileMenuOpen ? 'active is-active' : ''}`}
                  id="hamburger"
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
      {/* Mobile Menu Overlay/Container would natively be handled by the CSS logic for .site-menu.is-active if legacy CSS is used correctly */}
    </>
  )
}
