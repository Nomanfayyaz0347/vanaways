import React from 'react'
import Link from 'next/link'

export const BlogSection = () => {
    return (
        <section className="blog-list-strip">
            <div className="ctr-double">
                <div className="blog-list-strip-intro">
                    <h1>Latest Van News</h1>
                </div>
                <div className="blog-strip-list">
                    {/* Featured Article (Left Column) */}
                    <div className="blog-article blog-article-first">
                        <Link href="/news/the-vanaways-roundup-best-small-vans-for-2026">
                            <div className="blog-article-img">
                                <img src="/uploads/PHOTO-2025-05-01-16-43-21%202%20(1)-image(800x600-crop).jpg" alt="The Vanaways Roundup: Best Small Vans for 2026" loading="lazy" />
                            </div>
                            <div className="blog-article-content">
                                <h3>The Vanaways Roundup: Best Small Vans for 2026</h3>
                                <div className="blog-info">
                                    <img src="/themes/vanaways/img/logos/v-icon.svg" alt="Vanaways" width="41" height="41" />
                                    <div className="blog-info-inner">
                                        <div className="blog-author">Hannah Hill</div>
                                        <div className="blog-date"><span>8th Jan 2026</span></div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </div>

                    {/* Side Articles (Right Column) */}
                    <div className="blog-article-side">
                        {/* Side Article 1 */}
                        <div className="blog-article">
                            <Link href="/news/farizon-sv-electric-van-full-vanaways-review">
                                <div className="blog-article-img">
                                    <img src="/uploads/Farizon%20HH%201-image(240x177-crop).jpg" alt="Farizon SV Electric Van – Full Vanaways Review" loading="lazy" />
                                </div>
                                <div className="blog-article-content">
                                    <h3>Farizon SV Electric Van – Full Vanaways Review</h3>
                                    <div className="blog-info">
                                        <img src="/themes/vanaways/img/logos/v-icon.svg" alt="Vanaways" width="41" height="41" />
                                        <div className="blog-info-inner">
                                            <div className="blog-author">Hannah Hill</div>
                                            <div className="blog-date"><span>6th Jan 2026</span></div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>

                        {/* Side Article 2 */}
                        <div className="blog-article">
                            <Link href="/news/vanaways-officially-opens-bridgend-hub-the-first-in-its-nationwide-vanaways-connect-network">
                                <div className="blog-article-img">
                                    <img src="/uploads/DSC03622%20(2)-image(240x177-crop).jpg" alt="Vanaways Officially Opens Bridgend Hub" loading="lazy" />
                                </div>
                                <div className="blog-article-content">
                                    <h3>Vanaways Officially Opens Bridgend Hub – The First in its Nationwide &lsquo;Vanaways Connect&rsquo; Network</h3>
                                    <div className="blog-info">
                                        <img src="/themes/vanaways/img/logos/v-icon.svg" alt="Vanaways" width="41" height="41" />
                                        <div className="blog-info-inner">
                                            <div className="blog-author">Hannah Hill</div>
                                            <div className="blog-date"><span>4th Dec 2025</span></div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>

                        {/* Side Article 3 */}
                        <div className="blog-article">
                            <Link href="/news/vanaways-strengthens-operational-safety-through-strategic-fleet-partnership-with-fhoss">
                                <div className="blog-article-img">
                                    <img src="/uploads/DSC03584_1_35-image(240x177-crop).jpg" alt="Vanaways Strengthens Operational Safety" loading="lazy" />
                                </div>
                                <div className="blog-article-content">
                                    <h3>Vanaways Strengthens Operational Safety Through Strategic Fleet Partnership with FHOSS</h3>
                                    <div className="blog-info">
                                        <img src="/themes/vanaways/img/logos/v-icon.svg" alt="Vanaways" width="41" height="41" />
                                        <div className="blog-info-inner">
                                            <div className="blog-author">Hannah Hill</div>
                                            <div className="blog-date"><span>27th Nov 2025</span></div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
