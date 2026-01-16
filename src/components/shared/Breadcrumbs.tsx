'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface BreadcrumbsProps {
    style?: React.CSSProperties;
    className?: string;
}

export const Breadcrumbs = ({ style, className }: BreadcrumbsProps) => {
    const pathname = usePathname()

    // Don't show breadcrumbs on the homepage
    if (pathname === '/') return null

    // Split path into segments and remove empty strings
    const segments = pathname.split('/').filter(segment => segment !== '')

    // Function to format segment strings (e.g., 'meet-our-team' -> 'Meet Our Team')
    const formatSegment = (segment: string) => {
        return segment
            .split('-')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ')
    }

    return (
        <div className={`breadcrumbs ctr breadcrumbs--dark ${className || ''}`} style={style}>
            <ul className="layout inline-list breadcrumbs-list" aria-labelledby="breadcrumbMenu">
                <li><Link href="/">Home</Link></li>
                {segments.map((segment, index) => {
                    const href = `/${segments.slice(0, index + 1).join('/')}`
                    const isLast = index === segments.length - 1
                    const label = formatSegment(segment)

                    return (
                        <li key={href}>
                            {isLast ? (
                                <span>{label}</span>
                            ) : (
                                <Link href={href}>{label}</Link>
                            )}
                        </li>
                    )
                })}
            </ul>
            <ul className="layout inline-list breadcrumbs-list breadcrumbs-list-previous" aria-labelledby="breadcrumbMenu">
                <li><a href="#" onClick={(e) => { e.preventDefault(); window.history.back(); }}>Previous</a></li>
            </ul>
        </div>
    )
}
