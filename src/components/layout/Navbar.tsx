'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { getCloudinaryUrl } from '@/lib/cloudinary'

interface NavbarProps {
    mobileMenuOpen: boolean
    setMobileMenuOpen: (open: boolean) => void
}

export function Navbar({ mobileMenuOpen, setMobileMenuOpen }: NavbarProps) {
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
    const pathname = usePathname()

    // Close mobile menu and dropdowns on route change
    useEffect(() => {
        setMobileMenuOpen(false)
        setActiveDropdown(null)
    }, [pathname, setMobileMenuOpen])

    const toggleDropdown = (e: React.MouseEvent, name: string) => {
        e.preventDefault()
        e.stopPropagation()
        if (activeDropdown === name) {
            setActiveDropdown(null)
        } else {
            setActiveDropdown(name)
        }
    }

    const getDropdownClasses = (name: string, baseClass: string = '') => {
        const isActive = activeDropdown === name
        return `${baseClass} ${isActive ? 'active is-active' : ''}`.trim()
    }

    const handleLinkClick = () => {
        // Allow time for navigation to start before closing logic interferes, though usually fine.
        setMobileMenuOpen(false)
        setActiveDropdown(null)
    }

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            if (!target.closest('.site-menu') && mobileMenuOpen) {
                // Optional: Close menu if clicking outside content on mobile?
                // Usually handled by overlay, but resetting dropdowns helps.
                setActiveDropdown(null)
            }
        }
        document.addEventListener('click', handleClickOutside)
        return () => document.removeEventListener('click', handleClickOutside)
    }, [mobileMenuOpen])


    return (
        <nav id="site-menu" className={`site-menu ${mobileMenuOpen ? 'active is-active' : ''}`}>
            <ul className="main-nav layout">
                <li className={`dropdown-menu more-dropdown ${activeDropdown === 'vans' ? 'active' : ''}`}>
                    <a href="#" onClick={(e) => toggleDropdown(e, 'vans')} className={getDropdownClasses('vans')}>Vans</a>
                    <div className={`dropdown mega-menu ${getDropdownClasses('vans')}`}>
                        <ul className="layout module columns-4">
                            <li>
                                <p className="semi-bold">Offers</p>
                                <div className="dropdown-level-2">
                                    <ul className="layout module">
                                        <li><Link href="/vans/stock" onClick={handleLinkClick}>Stock Offers</Link></li>
                                        <li><Link href="/vans/special-offers" onClick={handleLinkClick}>Top Offers</Link></li>
                                        <li><Link href="/vans/electric" onClick={handleLinkClick}>Electric Van Offers</Link></li>
                                    </ul>
                                </div>
                            </li>
                            <li>
                                <p className="semi-bold">Bodytypes</p>
                                <div className="dropdown-level-2">
                                    <ul className="layout module">
                                        <li><Link href="/van-types/panel-van-small" onClick={handleLinkClick}>Panel Van Small</Link></li>
                                        <li><Link href="/van-types/panel-van-medium" onClick={handleLinkClick}>Panel Van Medium</Link></li>
                                        <li><Link href="/van-types/panel-van-large" onClick={handleLinkClick}>Panel Van Large</Link></li>
                                        <li><Link href="/van-types/pickup" onClick={handleLinkClick}>Pickups</Link></li>
                                        <li><Link href="/van-types/combi-van" onClick={handleLinkClick}>Combi Vans</Link></li>
                                        <li><Link href="/van-types/single-cab-tipper" onClick={handleLinkClick}>Single Cab Tipper</Link></li>
                                        <li><Link href="/van-types/low-loaders" onClick={handleLinkClick}>Low Loaders</Link></li>
                                        <li><Link href="/van-types/luton" onClick={handleLinkClick}>Luton Vans</Link></li>
                                        <li><Link href="/van-types/single-cab-dropside" onClick={handleLinkClick}>Single Cab Dropside</Link></li>
                                        <li><Link href="/van-types/double-cab-tipper" onClick={handleLinkClick}>Double Cab Tipper</Link></li>
                                        <li><Link href="/van-types/double-cab-dropside" onClick={handleLinkClick}>Double Cab Dropside</Link></li>
                                        <li><Link href="/van-types/car-derived-van" onClick={handleLinkClick}>Car Derived Vans</Link></li>
                                        <li><Link href="/van-types/curtain-side" onClick={handleLinkClick}>Curtain Side</Link></li>
                                    </ul>
                                </div>
                            </li>
                            <li>
                                <p className="semi-bold">Manufacturers</p>
                                <div className="dropdown-level-2">
                                    <ul className="layout module">
                                        <li className="with-logo"><Link href="/vans/citroen" onClick={handleLinkClick}><img src={getCloudinaryUrl("/themes/vanaways/img/manufacturer/citroën.svg")} alt="Citroën" />Citroën</Link></li>
                                        <li className="with-logo"><Link href="/vans/fiat" onClick={handleLinkClick}><img src={getCloudinaryUrl("/themes/vanaways/img/manufacturer/fiat.svg")} alt="Fiat" />Fiat</Link></li>
                                        <li className="with-logo"><Link href="/vans/ford" onClick={handleLinkClick}><img src={getCloudinaryUrl("/themes/vanaways/img/manufacturer/ford.svg")} alt="Ford" />Ford</Link></li>
                                        <li className="with-logo"><Link href="/vans/iveco" onClick={handleLinkClick}><img src={getCloudinaryUrl("/themes/vanaways/img/manufacturer/iveco.svg")} alt="Iveco" />Iveco</Link></li>
                                        <li className="with-logo"><Link href="/vans/maxus" onClick={handleLinkClick}><img src={getCloudinaryUrl("/themes/vanaways/img/manufacturer/maxus.svg")} alt="Maxus" />Maxus</Link></li>
                                        <li className="with-logo"><Link href="/vans/mercedes-benz" onClick={handleLinkClick}><img src={getCloudinaryUrl("/themes/vanaways/img/manufacturer/mercedes-benz.svg")} alt="Mercedes-Benz" />Mercedes-Benz</Link></li>
                                        <li className="with-logo"><Link href="/vans/nissan" onClick={handleLinkClick}><img src={getCloudinaryUrl("/themes/vanaways/img/manufacturer/nissan.svg")} alt="Nissan" />Nissan</Link></li>
                                        <li className="with-logo"><Link href="/vans/peugeot" onClick={handleLinkClick}><img src={getCloudinaryUrl("/themes/vanaways/img/manufacturer/peugeot.svg")} alt="Peugeot" />Peugeot</Link></li>
                                        <li className="with-logo"><Link href="/vans/renault" onClick={handleLinkClick}><img src={getCloudinaryUrl("/themes/vanaways/img/manufacturer/renault.svg")} alt="Renault" />Renault</Link></li>
                                        <li className="with-logo"><Link href="/vans/toyota" onClick={handleLinkClick}><img src={getCloudinaryUrl("/themes/vanaways/img/manufacturer/toyota.svg")} alt="Toyota" />Toyota</Link></li>
                                        <li className="with-logo"><Link href="/vans/vauxhall" onClick={handleLinkClick}><img src={getCloudinaryUrl("/themes/vanaways/img/manufacturer/vauxhall.svg")} alt="Vauxhall" />Vauxhall</Link></li>
                                        <li className="with-logo"><Link href="/vans/volkswagen" onClick={handleLinkClick}><img src={getCloudinaryUrl("/themes/vanaways/img/manufacturer/volkswagen.svg")} alt="Volkswagen" />Volkswagen</Link></li>
                                        <li><Link href="/vans/manufacturers" className="text-link--accent" onClick={handleLinkClick}>View All</Link></li>
                                    </ul>
                                </div>
                            </li>
                            <li>
                                <p className="semi-bold">Budgets</p>
                                <div className="dropdown-level-2">
                                    <ul className="layout module">
                                        <li><Link href="/vans/budget/under-200" onClick={handleLinkClick}>Under £200</Link></li>
                                        <li><Link href="/vans/budget/under-300" onClick={handleLinkClick}>Under £300</Link></li>
                                        <li><Link href="/vans/budget/300-500" onClick={handleLinkClick}>£300 - £500</Link></li>
                                        <li><Link href="/vans/budget/500+" onClick={handleLinkClick}>Above £500</Link></li>
                                    </ul>
                                </div>
                            </li>
                        </ul>
                    </div>
                </li>
                <li className={`dropdown-menu more-dropdown ${activeDropdown === 'electric' ? 'active' : ''}`}>
                    <a href="#" onClick={(e) => toggleDropdown(e, 'electric')} className={getDropdownClasses('electric')}>Electric</a>
                    <div className={`dropdown ${getDropdownClasses('electric')}`}>
                        <ul className="layout module columns-7">
                            <li className="single"><Link href="/vans/electric" onClick={handleLinkClick}>Electric Vans</Link></li>
                            <li className="single"><Link href="/electric-vehicles/is-electric-for-you" onClick={handleLinkClick}>Ready to Go Electric?</Link></li>
                            <li className="single"><Link href="/electric-vehicles/ulez-and-caz-in-e-vans" onClick={handleLinkClick}>ULEZ and CAZ in E-Vans</Link></li>
                            <li className="single"><Link href="/electric-vehicles/running-costs" onClick={handleLinkClick}>Running Costs</Link></li>
                            <li className="single"><Link href="/electric-vehicles/charging-electric-vans" onClick={handleLinkClick}>Charging Electric Vans</Link></li>
                            <li className="single"><Link href="/electric-vehicles/gov-grants" onClick={handleLinkClick}>Gov Grants</Link></li>
                            <li className="single"><Link href="/electric-vehicles/e-van-payloads" onClick={handleLinkClick}>E-Van Payloads</Link></li>
                        </ul>
                    </div>
                </li>
                <li><Link href="/van-fleet" onClick={handleLinkClick}>Van Fleet</Link></li>
                <li><Link href="/parcel-vans" onClick={handleLinkClick}>Parcel Vans</Link></li>
                <li className={`dropdown-menu more-dropdown ${activeDropdown === 'finance' ? 'active' : ''}`}>
                    <a href="#" onClick={(e) => toggleDropdown(e, 'finance')} className={getDropdownClasses('finance')}>Finance</a>
                    <div className={`dropdown ${getDropdownClasses('finance')}`}>
                        <ul className="layout module columns-5">
                            <li className="single"><Link href="/finance" onClick={handleLinkClick}>What Finance is best for you?</Link></li>
                            <li className="single"><Link href="/finance/finance-lease" onClick={handleLinkClick}>Finance Lease</Link></li>
                            <li className="single"><Link href="/finance/hire-purchase" onClick={handleLinkClick}>Hire Purchase</Link></li>
                            <li className="single"><Link href="/finance/contract-hire" onClick={handleLinkClick}>Contract Hire</Link></li>
                            <li className="single"><Link href="/finance/outright-purchase" onClick={handleLinkClick}>Outright Purchase</Link></li>
                        </ul>
                    </div>
                </li>
                <li><Link href="/part-exchange" onClick={handleLinkClick}>Part Exchange</Link></li>
                <li className={`dropdown-menu more-dropdown ${activeDropdown === 'guides' ? 'active' : ''}`}>
                    <a href="#" onClick={(e) => toggleDropdown(e, 'guides')} className={getDropdownClasses('guides')}>Guides</a>
                    <div className={`dropdown ${getDropdownClasses('guides')}`}>
                        <ul className="layout module columns-9">
                            <li className="single"><Link href="/guides" onClick={handleLinkClick}>All Guides</Link></li>
                            <li className="single"><Link href="/guides/bespoke-builds" onClick={handleLinkClick}>Bespoke Builds</Link></li>
                            <li className="single"><Link href="/guides/buying-guide" onClick={handleLinkClick}>Buying Guide</Link></li>
                            <li className="single"><Link href="/guides/clean-air-zones-explained" onClick={handleLinkClick}>Clean Air Zones</Link></li>
                            <li className="single"><Link href="/guides/fair-wear-tear-guide" onClick={handleLinkClick}>Fair Wear &amp; Tear Guide</Link></li>
                            <li className="single"><Link href="/guides/van-accessories" onClick={handleLinkClick}>Van Accessories</Link></li>
                            <li className="single"><Link href="/guides/end-of-contract" onClick={handleLinkClick}>End of Contract</Link></li>
                        </ul>
                    </div>
                </li>
                <li><Link href="/news" onClick={handleLinkClick}>News</Link></li>
                <li className={`dropdown-menu more-dropdown ${activeDropdown === 'about' ? 'active' : ''}`}>
                    <a href="#" onClick={(e) => toggleDropdown(e, 'about')} className={getDropdownClasses('about')}>About Us</a>
                    <div className={`dropdown ${getDropdownClasses('about')}`}>
                        <ul className="layout module columns-8">
                            <li className="single"><Link href="/about" onClick={handleLinkClick}>Vanaways</Link></li>
                            <li className="single"><Link href="/about/meet-our-team" onClick={handleLinkClick}>Meet Our Team</Link></li>
                            <li className="single"><Link href="https://www.assetfundinguk.co.uk/" target="_blank" onClick={handleLinkClick}>Asset Funding</Link></li>
                            <li className="single"><Link href="/join-our-team" onClick={handleLinkClick}>Join Our Team</Link></li>
                            <li className="single"><Link href="/about/reviews" onClick={handleLinkClick}>Customer Reviews</Link></li>
                            <li className="single"><Link href="/faq" onClick={handleLinkClick}>FAQs</Link></li>
                            <li className="single"><Link href="/about/van-insurance" onClick={handleLinkClick}>Van Insurance</Link></li>
                            <li className="single"><Link href="/contact" onClick={handleLinkClick}>Contact Us</Link></li>
                        </ul>
                    </div>
                </li>
                <li><Link href="/contact" onClick={handleLinkClick}>Contact</Link></li>
            </ul>
        </nav>
    )
}


