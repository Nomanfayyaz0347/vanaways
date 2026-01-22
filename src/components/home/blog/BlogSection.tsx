'use client'

import React from 'react'
import { BlogSectionDesktop } from './BlogSectionDesktop'
import { BlogSectionMobile } from './BlogSectionMobile'
import "./blog-section.css"; // Keep general styles if any, or remove if fully separated

export const BlogSection = () => {
    return (
        <>
            <div className="blog-section-desktop">
                <BlogSectionDesktop />
            </div>
            <div className="blog-section-mobile">
                <BlogSectionMobile />
            </div>
        </>
    )
}
