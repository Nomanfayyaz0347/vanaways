import React from 'react';
import Link from 'next/link';
import { guides } from './guidesData';
import { getCloudinaryUrl } from '@/lib/cloudinary';

export const GuidesList = () => {
    return (
        <section className="guide-page-list">
            <div className="guide-page-list-intro ctr-double">
                <h1>Van Leasing Guides</h1>
                <p>Our comprehensive guides will assist you in finding a brand new van at the right price. Dive into in-depth reviews and stay updated with the latest automotive guides.</p>
            </div>
            <div className="guide-articles-list ctr-double">
                {guides.map((guide) => (
                    <div className="guide-article" key={guide.slug}>
                        <Link href={`/guides/${guide.slug}`}>
                            <div className="guide-article-img">
                                <picture>
                                    <img
                                        src={getCloudinaryUrl(guide.image)}
                                        alt={guide.title}
                                        loading="lazy"
                                        width="800"
                                        height="600"
                                    />
                                </picture>
                            </div>
                            <div className="guide-article-content">
                                <picture>
                                    <img
                                        src={getCloudinaryUrl("/themes/vanaways/img/logos/v-icon.svg")}
                                        alt="Vanaways"
                                        loading="lazy"
                                        width="41"
                                        height="41"
                                    />
                                </picture>
                                <h2>{guide.title}</h2>
                                <div className="guide-article-tagline">
                                    <p>{guide.excerpt}</p>
                                </div>
                                <div className="guide-article-button">
                                    Find&nbsp;Out&nbsp;More
                                    <svg xmlns="http://www.w3.org/2000/svg" width="5.281" height="8.805" viewBox="0 0 5.281 8.805">
                                        <path id="Path_467" data-name="Path 467" d="M78.332,76.1a.879.879,0,0,1-.621-.257l-3.524-3.524a.878.878,0,0,1,1.242-1.242l2.9,2.9,2.9-2.9a.878.878,0,0,1,1.242,1.242l-3.524,3.524A.876.876,0,0,1,78.332,76.1Z" transform="translate(-70.818 82.735) rotate(-90)" fill="#e92a3e" />
                                    </svg>
                                </div>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>
        </section>
    );
};
