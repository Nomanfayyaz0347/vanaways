import React from 'react';
import Link from 'next/link';
import { NewsShareButtons } from './NewsShareButtons';

interface NewsArticleBodyProps {
    content: string;
    shareUrl: string;
    title: string;
}

export const NewsArticleBody: React.FC<NewsArticleBodyProps> = ({ content, shareUrl, title }) => {
    // Ensure relative paths in the HTML content point to the root correctly
    const safeContent = content
        .replace(/\.\.\/uploads/g, '/uploads')
        .replace(/\.\.\/themes/g, '/themes');

    return (
        <section className="blog-article-full ctr-double" id="blog-article">
            <div className="main">
                <div className="editor ">
                    <div className="blog-article-body" id="article-body">
                        <div className="blog-content">
                            <div className="blog-content-inner" dangerouslySetInnerHTML={{ __html: safeContent }} />
                        </div>
                        <NewsShareButtons shareUrl={shareUrl} title={title} />
                        <div className="view-more">
                            <Link href="/news">
                                <svg xmlns="http://www.w3.org/2000/svg" width="8.434" height="12.503" viewBox="0 0 8.434 12.503">
                                    <path id="Path_10481" data-name="Path 10481" d="M974.917,946.017l4.491,5.424,4.491-5.424" transform="translate(952.692 -973.157) rotate(90)" fill="none" stroke="#e92a3e" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path>
                                </svg>
                                <span>
                                    Back&nbsp;to&nbsp;News
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
