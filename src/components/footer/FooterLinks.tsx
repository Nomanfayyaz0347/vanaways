'use client'

import React, { useState } from 'react'
import Link from 'next/link'

export interface FooterLink {
    label: string;
    href: string;
}

export interface FooterSection {
    title: string;
    links: FooterLink[];
}

export const footerSections: FooterSection[] = [
    {
        title: "Our Company",
        links: [
            { label: "About Us", href: "/about" },
            { label: "Latest News", href: "/news" },
            { label: "Join Our Team", href: "/join-our-team" },
            { label: "FAQs", href: "/faq" },
            { label: "Contact Us", href: "/contact" }
        ]
    },
    {
        title: "Finance",
        links: [
            { label: "Contract Hire", href: "/finance/contract-hire" },
            { label: "Finance Lease", href: "/finance/finance-lease" },
            { label: "Hire Purchase", href: "/finance/hire-purchase" },
            { label: "Outright Purchase", href: "/finance/outright-purchase" }
        ]
    },
    {
        title: "Legal",
        links: [
            { label: "Our Commitment to Sustainability", href: "/about/our-commitment-to-sustainability" },
            { label: "Initial Disclosure", href: "/legal/initial-disclosure" },
            { label: "Information Notice", href: "/legal/information-notice" },
            { label: "Complaint Procedure", href: "/legal/complaints-procedure" },
            { label: "Privacy Policy", href: "/legal/privacy-policy" },
            { label: "Cookie Policy", href: "/legal/cookie-policy" }
        ]
    }
];

export const FooterLinks = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleSection = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <>
            {footerSections.map((section, index) => (
                <div
                    key={index}
                    className={`footer-links-grid-item mobile-accordion mobile-accordion--footer no-scroll ${openIndex === index ? 'active' : ''}`}
                >
                    <h3
                        className="footer-links-grid-item-header mobile-accordion-header"
                        onClick={() => toggleSection(index)}
                        style={{ cursor: 'pointer' }}
                    >
                        {section.title} <span className="plus"></span>
                    </h3>
                    <ul className="layout mobile-accordion-wrapper">
                        {section.links.map((link, linkIndex) => (
                            <li key={linkIndex}><Link href={link.href}>{link.label}</Link></li>
                        ))}
                    </ul>
                </div>
            ))}
        </>
    )
}
