import React from 'react'
import Link from 'next/link'
import { blogData } from './blogData'
import { getCloudinaryUrl } from '@/lib/cloudinary'

export const BlogSectionDesktop = () => {
    // Featured article is the first one
    const featuredArticle = blogData[0];
    // Side articles are the rest
    const sideArticles = blogData.slice(1);

    return (
        <section className="blog-list-strip">
            <div className="ctr-double">
                <div className="blog-list-strip-intro">
                    <h1>Latest Van News</h1>
                </div>
                <div className="blog-strip-list">
                    {/* Featured Article (Left Column) */}
                    <div className="blog-article blog-article-first">
                        <Link href={featuredArticle.href}>
                            <div className="blog-article-img">
                                <img src={getCloudinaryUrl(featuredArticle.image)} alt={featuredArticle.alt} loading="lazy" />
                            </div>
                            <div className="blog-article-content">
                                <h3>{featuredArticle.title}</h3>
                                <div className="blog-info">
                                    <img src={getCloudinaryUrl("/themes/vanaways/img/logos/v-icon.svg")} alt="Vanaways" width="41" height="41" />
                                    <div className="blog-info-inner">
                                        <div className="blog-author">{featuredArticle.author}</div>
                                        <div className="blog-date"><span>{featuredArticle.date}</span></div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </div>

                    {/* Side Articles (Right Column) */}
                    <div className="blog-article-side">
                        {sideArticles.map((article) => (
                            <div className="blog-article" key={article.id}>
                                <Link href={article.href}>
                                    <div className="blog-article-img">
                                        <img src={getCloudinaryUrl(article.image)} alt={article.alt} loading="lazy" />
                                    </div>
                                    <div className="blog-article-content">
                                        <h3>{article.title}</h3>
                                        <div className="blog-info">
                                            <img src={getCloudinaryUrl("/themes/vanaways/img/logos/v-icon.svg")} alt="Vanaways" width="41" height="41" />
                                            <div className="blog-info-inner">
                                                <div className="blog-author">{article.author}</div>
                                                <div className="blog-date"><span>{article.date}</span></div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
