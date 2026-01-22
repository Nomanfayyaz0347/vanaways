'use client'

import { useState } from 'react'
import { MobileFilterButton } from './MobileFilterButton'
import './vans-search.css'

interface VansSearchLayoutProps {
    sidebar: React.ReactNode
    children: React.ReactNode
}

export function VansSearchLayout({ sidebar, children }: VansSearchLayoutProps) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)

    return (
        <div className="search ctr">
            <MobileFilterButton onClick={() => setIsSidebarOpen(!isSidebarOpen)} />

            <div className="search-content" data-module="Van.Size">
                {/* Sidebar Filters */}
                <section className={`search-aside ${isSidebarOpen ? 'active' : ''}`}>
                    <div
                        className="mobile-filter-close-btn"
                        onClick={() => setIsSidebarOpen(false)}
                        style={{
                            display: isSidebarOpen ? 'block' : 'none',
                            textAlign: 'right',
                            padding: '10px',
                            cursor: 'pointer',
                            fontSize: '24px',
                            position: 'absolute',
                            top: '10px',
                            right: '10px',
                            zIndex: 100
                        }}
                    >
                        ×
                    </div>
                    {sidebar}
                </section>

                {/* Main Content */}
                <div className="search-results">
                    {children}
                </div>
            </div>

            {/* Overlay for mobile when menu is open */}
            <div
                className={`sidebar-overlay ${isSidebarOpen ? 'active' : ''}`}
                onClick={() => setIsSidebarOpen(false)}
            />
        </div>
    )
}
