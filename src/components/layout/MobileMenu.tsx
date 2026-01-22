'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, Variants } from 'framer-motion'
import { ChevronDown, X, ChevronRight } from 'lucide-react'
import { getCloudinaryUrl } from '@/lib/cloudinary'

interface MobileMenuProps {
    isOpen: boolean
    onClose: () => void
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
    const [expandedMenu, setExpandedMenu] = useState<string | null>(null)
    const [expandedSubMenu, setExpandedSubMenu] = useState<string | null>(null)

    const toggleMenu = (name: string) => {
        setExpandedMenu(expandedMenu === name ? null : name)
        setExpandedSubMenu(null) // Reset sub-sub-menus when changing main category
    }

    const toggleSubMenu = (e: React.MouseEvent, name: string) => {
        e.stopPropagation()
        setExpandedSubMenu(expandedSubMenu === name ? null : name)
    }

    const menuVariants: Variants = {
        closed: {
            x: '100%',
            transition: {
                type: "spring",
                stiffness: 300,
                damping: 30
            }
        },
        open: {
            x: '0%',
            transition: {
                type: "spring",
                stiffness: 300,
                damping: 30
            }
        }
    }

    const overlayVariants: Variants = {
        closed: { opacity: 0 },
        open: { opacity: 1 }
    }

    // Helper for links to close menu on click
    const handleLinkClick = () => {
        onClose()
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Overlay */}
                    <motion.div
                        className="mm-overlay"
                        initial="closed"
                        animate="open"
                        exit="closed"
                        variants={overlayVariants}
                        onClick={onClose}
                    />

                    {/* Side Drawer */}
                    <motion.div
                        className="mm-drawer"
                        initial="closed"
                        animate="open"
                        exit="closed"
                        variants={menuVariants}
                    >
                        <div className="mm-header">
                            <Link href="/" onClick={handleLinkClick}>
                                <img src={getCloudinaryUrl("/themes/vanaways/img/logos/vanaways-red-reverse.png")} alt="Vanaways" className="mm-logo" />
                            </Link>
                            <button
                                onClick={onClose}
                                className="mm-close-btn"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        <nav className="mm-nav">
                            <ul className="mm-list">
                                {/* VANS MENU */}
                                <li className="mm-list-item">
                                    <div
                                        onClick={() => toggleMenu('vans')}
                                        className={`mm-item-toggle ${expandedMenu === 'vans' ? 'active' : ''}`}
                                    >
                                        <span>Vans</span>
                                        <ChevronDown size={20} className={`mm-chevron ${expandedMenu === 'vans' ? 'rotated' : ''}`} />
                                    </div>

                                    <AnimatePresence>
                                        {expandedMenu === 'vans' && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="mm-accordion-content"
                                            >
                                                {/* Offers */}
                                                <div className="mm-section">
                                                    <div
                                                        onClick={(e) => toggleSubMenu(e, 'offers')}
                                                        className="mm-subitem-toggle"
                                                    >
                                                        <p className="mm-subtitle-interactive">Offers</p>
                                                        <ChevronRight size={16} className={`mm-chevron-small ${expandedSubMenu === 'offers' ? 'rotated' : ''}`} />
                                                    </div>
                                                    {expandedSubMenu === 'offers' && (
                                                        <ul className="mm-sublist">
                                                            <li><Link href="/vans/stock" onClick={handleLinkClick} className="mm-link">Stock Offers</Link></li>
                                                            <li><Link href="/vans/special-offers" onClick={handleLinkClick} className="mm-link">Top Offers</Link></li>
                                                            <li><Link href="/vans/electric" onClick={handleLinkClick} className="mm-link">Electric Van Offers</Link></li>
                                                        </ul>
                                                    )}
                                                </div>

                                                {/* Bodytypes */}
                                                <div className="mm-section">
                                                    <div
                                                        onClick={(e) => toggleSubMenu(e, 'bodytypes')}
                                                        className="mm-subitem-toggle"
                                                    >
                                                        <p className="mm-subtitle-interactive">Bodytypes</p>
                                                        <ChevronRight size={16} className={`mm-chevron-small ${expandedSubMenu === 'bodytypes' ? 'rotated' : ''}`} />
                                                    </div>
                                                    {expandedSubMenu === 'bodytypes' && (
                                                        <ul className="mm-sublist">
                                                            <li><Link href="/van-types/panel-van-small" onClick={handleLinkClick} className="mm-link">Panel Van Small</Link></li>
                                                            <li><Link href="/van-types/panel-van-medium" onClick={handleLinkClick} className="mm-link">Panel Van Medium</Link></li>
                                                            <li><Link href="/van-types/panel-van-large" onClick={handleLinkClick} className="mm-link">Panel Van Large</Link></li>
                                                            <li><Link href="/van-types/pickup" onClick={handleLinkClick} className="mm-link">Pickups</Link></li>
                                                            <li><Link href="/van-types/combi-van" onClick={handleLinkClick} className="mm-link">Combi Vans</Link></li>
                                                            <li><Link href="/van-types/single-cab-tipper" onClick={handleLinkClick} className="mm-link">Single Cab Tipper</Link></li>
                                                            <li><Link href="/van-types/low-loaders" onClick={handleLinkClick} className="mm-link">Low Loaders</Link></li>
                                                            <li><Link href="/van-types/luton" onClick={handleLinkClick} className="mm-link">Luton Vans</Link></li>
                                                            <li><Link href="/van-types/single-cab-dropside" onClick={handleLinkClick} className="mm-link">Single Cab Dropside</Link></li>
                                                            <li><Link href="/van-types/double-cab-tipper" onClick={handleLinkClick} className="mm-link">Double Cab Tipper</Link></li>
                                                            <li><Link href="/van-types/double-cab-dropside" onClick={handleLinkClick} className="mm-link">Double Cab Dropside</Link></li>
                                                            <li><Link href="/van-types/car-derived-van" onClick={handleLinkClick} className="mm-link">Car Derived Vans</Link></li>
                                                            <li><Link href="/van-types/curtain-side" onClick={handleLinkClick} className="mm-link">Curtain Side</Link></li>
                                                        </ul>
                                                    )}
                                                </div>

                                                {/* Manufacturers */}
                                                <div className="mm-section">
                                                    <div
                                                        onClick={(e) => toggleSubMenu(e, 'manufacturers')}
                                                        className="mm-subitem-toggle"
                                                    >
                                                        <p className="mm-subtitle-interactive">Manufacturers</p>
                                                        <ChevronRight size={16} className={`mm-chevron-small ${expandedSubMenu === 'manufacturers' ? 'rotated' : ''}`} />
                                                    </div>

                                                    {expandedSubMenu === 'manufacturers' && (
                                                        <ul className="mm-grid-2">
                                                            <li><Link href="/vans/citroen" onClick={handleLinkClick} className="mm-link-icon"><img src={getCloudinaryUrl("/themes/vanaways/img/manufacturer/citroën.svg")} alt="Citroën" className="mm-icon" />Citroën</Link></li>
                                                            <li><Link href="/vans/fiat" onClick={handleLinkClick} className="mm-link-icon"><img src={getCloudinaryUrl("/themes/vanaways/img/manufacturer/fiat.svg")} alt="Fiat" className="mm-icon" />Fiat</Link></li>
                                                            <li><Link href="/vans/ford" onClick={handleLinkClick} className="mm-link-icon"><img src={getCloudinaryUrl("/themes/vanaways/img/manufacturer/ford.svg")} alt="Ford" className="mm-icon" />Ford</Link></li>
                                                            <li><Link href="/vans/iveco" onClick={handleLinkClick} className="mm-link-icon"><img src={getCloudinaryUrl("/themes/vanaways/img/manufacturer/iveco.svg")} alt="Iveco" className="mm-icon" />Iveco</Link></li>
                                                            <li><Link href="/vans/maxus" onClick={handleLinkClick} className="mm-link-icon"><img src={getCloudinaryUrl("/themes/vanaways/img/manufacturer/maxus.svg")} alt="Maxus" className="mm-icon" />Maxus</Link></li>
                                                            <li><Link href="/vans/mercedes-benz" onClick={handleLinkClick} className="mm-link-icon"><img src={getCloudinaryUrl("/themes/vanaways/img/manufacturer/mercedes-benz.svg")} alt="Mercedes-Benz" className="mm-icon" />Mercedes-Benz</Link></li>
                                                            <li><Link href="/vans/nissan" onClick={handleLinkClick} className="mm-link-icon"><img src={getCloudinaryUrl("/themes/vanaways/img/manufacturer/nissan.svg")} alt="Nissan" className="mm-icon" />Nissan</Link></li>
                                                            <li><Link href="/vans/peugeot" onClick={handleLinkClick} className="mm-link-icon"><img src={getCloudinaryUrl("/themes/vanaways/img/manufacturer/peugeot.svg")} alt="Peugeot" className="mm-icon" />Peugeot</Link></li>
                                                            <li><Link href="/vans/renault" onClick={handleLinkClick} className="mm-link-icon"><img src={getCloudinaryUrl("/themes/vanaways/img/manufacturer/renault.svg")} alt="Renault" className="mm-icon" />Renault</Link></li>
                                                            <li><Link href="/vans/toyota" onClick={handleLinkClick} className="mm-link-icon"><img src={getCloudinaryUrl("/themes/vanaways/img/manufacturer/toyota.svg")} alt="Toyota" className="mm-icon" />Toyota</Link></li>
                                                            <li><Link href="/vans/vauxhall" onClick={handleLinkClick} className="mm-link-icon"><img src={getCloudinaryUrl("/themes/vanaways/img/manufacturer/vauxhall.svg")} alt="Vauxhall" className="mm-icon" />Vauxhall</Link></li>
                                                            <li><Link href="/vans/volkswagen" onClick={handleLinkClick} className="mm-link-icon"><img src={getCloudinaryUrl("/themes/vanaways/img/manufacturer/volkswagen.svg")} alt="Volkswagen" className="mm-icon" />Volkswagen</Link></li>
                                                            <li className="mm-col-span-2"><Link href="/vans/manufacturers" className="mm-link-accent" onClick={handleLinkClick}>View All Manufacturers</Link></li>
                                                        </ul>
                                                    )}
                                                </div>

                                                {/* Budgets */}
                                                <div className="mm-section">
                                                    <div
                                                        onClick={(e) => toggleSubMenu(e, 'budgets')}
                                                        className="mm-subitem-toggle"
                                                    >
                                                        <p className="mm-subtitle-interactive">Budgets</p>
                                                        <ChevronRight size={16} className={`mm-chevron-small ${expandedSubMenu === 'budgets' ? 'rotated' : ''}`} />
                                                    </div>

                                                    {expandedSubMenu === 'budgets' && (
                                                        <ul className="mm-sublist">
                                                            <li><Link href="/vans/budget/under-200" onClick={handleLinkClick} className="mm-link">Under £200</Link></li>
                                                            <li><Link href="/vans/budget/under-300" onClick={handleLinkClick} className="mm-link">Under £300</Link></li>
                                                            <li><Link href="/vans/budget/300-500" onClick={handleLinkClick} className="mm-link">£300 - £500</Link></li>
                                                            <li><Link href="/vans/budget/500+" onClick={handleLinkClick} className="mm-link">Above £500</Link></li>
                                                        </ul>
                                                    )}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </li>

                                {/* ELECTRIC MENU */}
                                <li className="mm-list-item">
                                    <div
                                        onClick={() => toggleMenu('electric')}
                                        className={`mm-item-toggle ${expandedMenu === 'electric' ? 'active' : ''}`}
                                    >
                                        <span>Electric</span>
                                        <ChevronDown size={20} className={`mm-chevron ${expandedMenu === 'electric' ? 'rotated' : ''}`} />
                                    </div>
                                    <AnimatePresence>
                                        {expandedMenu === 'electric' && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="mm-accordion-content"
                                            >
                                                <ul className="mm-sublist">
                                                    <li><Link href="/vans/electric" onClick={handleLinkClick} className="mm-link">Electric Vans</Link></li>
                                                    <li><Link href="/electric-vehicles/is-electric-for-you" onClick={handleLinkClick} className="mm-link">Ready to Go Electric?</Link></li>
                                                    <li><Link href="/electric-vehicles/ulez-and-caz-in-e-vans" onClick={handleLinkClick} className="mm-link">ULEZ and CAZ in E-Vans</Link></li>
                                                    <li><Link href="/electric-vehicles/running-costs" onClick={handleLinkClick} className="mm-link">Running Costs</Link></li>
                                                    <li><Link href="/electric-vehicles/charging-electric-vans" onClick={handleLinkClick} className="mm-link">Charging Electric Vans</Link></li>
                                                    <li><Link href="/electric-vehicles/gov-grants" onClick={handleLinkClick} className="mm-link">Gov Grants</Link></li>
                                                    <li><Link href="/electric-vehicles/e-van-payloads" onClick={handleLinkClick} className="mm-link">E-Van Payloads</Link></li>
                                                </ul>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </li>

                                {/* SIMPLE LINKS */}
                                <li className="mm-list-item-simple">
                                    <Link href="/van-fleet" onClick={handleLinkClick} className="mm-link-block">Van Fleet</Link>
                                </li>
                                <li className="mm-list-item-simple">
                                    <Link href="/parcel-vans" onClick={handleLinkClick} className="mm-link-block">Parcel Vans</Link>
                                </li>

                                {/* FINANCE MENU */}
                                <li className="mm-list-item">
                                    <div
                                        onClick={() => toggleMenu('finance')}
                                        className={`mm-item-toggle ${expandedMenu === 'finance' ? 'active' : ''}`}
                                    >
                                        <span>Finance</span>
                                        <ChevronDown size={20} className={`mm-chevron ${expandedMenu === 'finance' ? 'rotated' : ''}`} />
                                    </div>
                                    <AnimatePresence>
                                        {expandedMenu === 'finance' && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="mm-accordion-content"
                                            >
                                                <ul className="mm-sublist">
                                                    <li><Link href="/finance" onClick={handleLinkClick} className="mm-link">What Finance is best for you?</Link></li>
                                                    <li><Link href="/finance/finance-lease" onClick={handleLinkClick} className="mm-link">Finance Lease</Link></li>
                                                    <li><Link href="/finance/hire-purchase" onClick={handleLinkClick} className="mm-link">Hire Purchase</Link></li>
                                                    <li><Link href="/finance/contract-hire" onClick={handleLinkClick} className="mm-link">Contract Hire</Link></li>
                                                    <li><Link href="/finance/outright-purchase" onClick={handleLinkClick} className="mm-link">Outright Purchase</Link></li>
                                                </ul>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </li>

                                <li className="mm-list-item-simple">
                                    <Link href="/part-exchange" onClick={handleLinkClick} className="mm-link-block">Part Exchange</Link>
                                </li>

                                {/* GUIDES MENU */}
                                <li className="mm-list-item">
                                    <div
                                        onClick={() => toggleMenu('guides')}
                                        className={`mm-item-toggle ${expandedMenu === 'guides' ? 'active' : ''}`}
                                    >
                                        <span>Guides</span>
                                        <ChevronDown size={20} className={`mm-chevron ${expandedMenu === 'guides' ? 'rotated' : ''}`} />
                                    </div>
                                    <AnimatePresence>
                                        {expandedMenu === 'guides' && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="mm-accordion-content"
                                            >
                                                <ul className="mm-sublist">
                                                    <li><Link href="/guides" onClick={handleLinkClick} className="mm-link">All Guides</Link></li>
                                                    <li><Link href="/guides/bespoke-builds" onClick={handleLinkClick} className="mm-link">Bespoke Builds</Link></li>
                                                    <li><Link href="/guides/buying-guide" onClick={handleLinkClick} className="mm-link">Buying Guide</Link></li>
                                                    <li><Link href="/guides/clean-air-zones-explained" onClick={handleLinkClick} className="mm-link">Clean Air Zones</Link></li>
                                                    <li><Link href="/guides/fair-wear-tear-guide" onClick={handleLinkClick} className="mm-link">Fair Wear &amp; Tear Guide</Link></li>
                                                    <li><Link href="/guides/van-accessories" onClick={handleLinkClick} className="mm-link">Van Accessories</Link></li>
                                                    <li><Link href="/guides/end-of-contract" onClick={handleLinkClick} className="mm-link">End of Contract</Link></li>
                                                </ul>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </li>

                                <li className="mm-list-item-simple">
                                    <Link href="/news" onClick={handleLinkClick} className="mm-link-block">News</Link>
                                </li>

                                {/* ABOUT US MENU */}
                                <li className="mm-list-item">
                                    <div
                                        onClick={() => toggleMenu('about')}
                                        className={`mm-item-toggle ${expandedMenu === 'about' ? 'active' : ''}`}
                                    >
                                        <span>About Us</span>
                                        <ChevronDown size={20} className={`mm-chevron ${expandedMenu === 'about' ? 'rotated' : ''}`} />
                                    </div>
                                    <AnimatePresence>
                                        {expandedMenu === 'about' && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="mm-accordion-content"
                                            >
                                                <ul className="mm-sublist">
                                                    <li><Link href="/about" onClick={handleLinkClick} className="mm-link">Vanaways</Link></li>
                                                    <li><Link href="/about/meet-our-team" onClick={handleLinkClick} className="mm-link">Meet Our Team</Link></li>
                                                    <li><Link href="https://www.assetfundinguk.co.uk/" target="_blank" onClick={handleLinkClick} className="mm-link">Asset Funding</Link></li>
                                                    <li><Link href="/join-our-team" onClick={handleLinkClick} className="mm-link">Join Our Team</Link></li>
                                                    <li><Link href="/about/reviews" onClick={handleLinkClick} className="mm-link">Customer Reviews</Link></li>
                                                    <li><Link href="/faq" onClick={handleLinkClick} className="mm-link">FAQs</Link></li>
                                                    <li><Link href="/about/van-insurance" onClick={handleLinkClick} className="mm-link">Van Insurance</Link></li>
                                                    <li><Link href="/contact" onClick={handleLinkClick} className="mm-link">Contact Us</Link></li>
                                                </ul>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </li>

                                <li className="mm-list-item-simple">
                                    <Link href="/contact" onClick={handleLinkClick} className="mm-link-block">Contact</Link>
                                </li>
                            </ul>
                        </nav>

                        <div className="mm-footer">
                            <p className="mm-copyright">&copy; {new Date().getFullYear()} Vanaways. All rights reserved.</p>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
