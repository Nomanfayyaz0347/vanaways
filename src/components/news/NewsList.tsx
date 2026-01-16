"use client";
import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { blogPosts } from './newsData';

export const NewsList = () => {
    const [activeTag, setActiveTag] = useState('all');

    const filteredPosts = useMemo(() => {
        if (activeTag === 'all') {
            return blogPosts;
        }
        return blogPosts.filter(post => post.tags?.includes(activeTag));
    }, [activeTag]);

    const handleTagClick = (tag: string, e: React.MouseEvent) => {
        e.preventDefault();
        setActiveTag(tag);
    };

    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setActiveTag(e.target.value);
    };

    return (
        <>
            <div className="blog-page-section-tags">
                <div className="ctr-double">
                    <ul className="layout blog-filters toggle-tags">
                        <li className={activeTag === 'all' ? 'active' : ''}>
                            <a href="#" onClick={(e) => handleTagClick('all', e)}>All</a>
                        </li>
                        <li className={activeTag === 'van advice' ? 'active' : ''}>
                            <a href="#" onClick={(e) => handleTagClick('van advice', e)}>van advice</a>
                        </li>
                        <li className={activeTag === 'press release' ? 'active' : ''}>
                            <a href="#" onClick={(e) => handleTagClick('press release', e)}>press release</a>
                        </li>
                        <li className={activeTag === 'van review' ? 'active' : ''}>
                            <a href="#" onClick={(e) => handleTagClick('van review', e)}>van review</a>
                        </li>
                    </ul>

                    <div className="form-group tags-dropdown">
                        <label htmlFor="tags-dropdown" className="visuallyhidden">Filter by</label>
                        <select
                            className="form-control select-css blog-tags-dropdown"
                            id="tags-dropdown"
                            value={activeTag}
                            onChange={handleSelectChange}
                        >
                            <option value="all">Showing: All</option>
                            <option value="van advice">Showing: van advice</option>
                            <option value="press release">Showing: press release</option>
                            <option value="van review">Showing: van review</option>
                        </select>
                    </div>
                </div>
            </div>

            <section className="blog-page-section toggle-section" id="blog-page-section">
                <div className="ctr-double">
                    <div className="blog-page-section-grid blog-articles-list">
                        {filteredPosts.length > 0 ? (
                            filteredPosts.map((post) => (
                                <div key={post.id} className="blog-article toggle-article active">
                                    <div className="blog-article-inner">
                                        <Link href={post.link}>
                                            <div className="blog-article-img">
                                                <picture>
                                                    <img
                                                        src={post.image}
                                                        srcSet={post.srcset}
                                                        alt={post.title}
                                                        loading="lazy"
                                                        width="800"
                                                        height="600"
                                                    />
                                                </picture>
                                            </div>
                                            <div className="blog-article-content">
                                                <h3>{post.title}</h3>
                                                <div className="blog-info">
                                                    <picture>
                                                        <img src={post.authorIcon} alt={post.author} loading="lazy" width="41" height="41" />
                                                    </picture>

                                                    <div className="blog-info-inner">
                                                        <div className="blog-author">{post.author}</div>
                                                        <div className="blog-date">
                                                            <span>{post.date}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </Link>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div style={{ gridColumn: '1 / -1', padding: '40px', textAlign: 'center' }}>
                                <p>No articles found for this category.</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </>
    );
};
