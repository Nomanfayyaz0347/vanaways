import React from 'react';

interface NewsArticleHeaderProps {
    title: string;
    author: string;
    date: string;
    authorIcon: string;
}

export const NewsArticleHeader: React.FC<NewsArticleHeaderProps> = ({ title, author, date, authorIcon }) => {
    return (
        <div className="blog-article-header full-header">
            <div className="full-header-intro ctr-double">
                <div className="header-content" id="manufacturer-header-content">
                    <h1 className="h1">{title}</h1>
                    <div className="blog-info">
                        <picture>
                            <img src={authorIcon} alt="Vanaways" loading="lazy" width="41" height="41" />
                        </picture>
                        <div className="blog-info-inner">
                            <div className="blog-author">{author}</div>
                            <div className="blog-date">
                                <span>{date}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
