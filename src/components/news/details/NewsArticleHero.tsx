import React from 'react';

interface NewsArticleHeroProps {
    image: string;
    srcset: string;
    title: string;
}

export const NewsArticleHero: React.FC<NewsArticleHeroProps> = ({ image, srcset, title }) => {
    return (
        <div className="blog-article-img-wrapper">
            <div className="blog-article-img">
                <div className="">
                    <picture>
                        {srcset && <source srcSet={srcset} />}
                        <img
                            src={image}
                            alt={title}
                            loading="lazy"
                            width="800"
                            height="600"
                        />
                    </picture>
                </div>
            </div>
        </div>
    );
};
