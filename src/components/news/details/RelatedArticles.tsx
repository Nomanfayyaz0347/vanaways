import React from 'react';
import Link from 'next/link';
import { BlogPost } from '../newsData';

interface RelatedArticlesProps {
    articles: BlogPost[];
}

export const RelatedArticles: React.FC<RelatedArticlesProps> = ({ articles }) => {
    if (!articles || articles.length === 0) return null;

    return (
        <section className="blog-related-articles">
            <div className="ctr-double">
                <div className="blog-related-articles-intro">
                    <h2>Related Articles</h2>
                </div>
                <div className="blog-related-articles-list">
                    {articles.map((post) => {
                        return (
                            <div key={post.id} className="blog-article">
                                <div className="blog-article-inner">
                                    <Link href={`/news/${post.slug}`}>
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
                                                    <img src={post.authorIcon} alt="Vanaways" loading="lazy" width="41" height="41" />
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
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
