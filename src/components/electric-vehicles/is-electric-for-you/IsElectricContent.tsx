import React from 'react';
import Image from 'next/image';
import { getCloudinaryUrl } from '@/lib/cloudinary';

export const IsElectricContent = () => {
    return (
        <div className="flexible-content about-page" id="main">
            <div className="ctr-double">
                <div className="flexible-content-inner">
                    <section className="block-columns-puff spacing-medium" style={{ order: 0 }}>
                        <div className="column image-right">
                            <div className="text">
                                <h2>Introduction to Electric Vans</h2>
                                <p>The impending ban on diesel and petrol vans in 2035, coupled with the expansion of clean air zones across the UK, has spurred a growing interest in electric vehicles (EVs) among consumers. This shift has led manufacturers to diversify their EV offerings, reflecting a broader trend in the automotive industry. Businesses are reevaluating their fleet choices to align with sustainability goals as environmental concerns take centre stage.</p>
                                <p>One of the primary driving factors behind the surge in electric van sales is the significant cost savings they can offer over their traditional combustion engine counterparts. Lower maintenance costs, coupled with increasingly competitive prices for electric vans, make them an attractive investment for businesses across various sectors. Additionally, businesses can capitalise on the government grants and incentives available, encouraging more businesses to make the switch.</p>
                                <p>&nbsp;</p>
                            </div>
                            <div className="image">
                                <picture style={{ maxHeight: '400px', width: '100%' }}>
                                    <Image
                                        src={getCloudinaryUrl("/uploads/Electric van small-image(960x732-crop).jpg")}
                                        alt="Electric Van"
                                        width={960}
                                        height={732}
                                        style={{ maxHeight: '400px', width: '100%', height: 'auto' }}
                                    />
                                </picture>
                            </div>

                        </div>
                    </section>
                    <section className=" block-single-text align-left spacing-medium" style={{ order: 0 }}>
                        <div className="text">
                            <h2>Range and Battery Technology</h2>
                            <p>The most common concern with electric vehicles in general is their range capabilities and accessibility to charging points when on the road. Range anxiety, once a significant concern for EV owners, has been alleviated with advancements in battery technology and the expansion of charging infrastructure.</p>
                            <p>Lithium-Ion batteries, the most common type used in electric vehicles, boast higher energy-to-weight ratios and low self-discharge levels, resulting in better energy storage and longer-lasting charge, meaning you get more out of a single journey. Additionally, innovations such as cell balancers now allow for targeted repairs, opposed to entire cell replacement, increasing cost efficiency, and extending the lifespan of batteries.</p>
                        </div>
                    </section>
                    <section className="topbottom block-single-text align-left spacing-medium" style={{ order: 2 }}>
                        <div className="text">
                            <p>
                                <Image
                                    src={getCloudinaryUrl("/uploads/Electric-Vans-Website-1.png")}
                                    alt="Electric Vans Info"
                                    width={1920}
                                    height={432}
                                    style={{ maxWidth: '100%', height: 'auto' }}
                                />
                            </p>
                        </div>
                    </section>



                    <section className="block-single-text align-left spacing-medium" style={{ order: 3 }}>
                        <div className="text">
                            <h2>Charging Infrastructure:</h2>
                            <p>Access to a reliable and widespread charging network is crucial for electric van fleets to minimise downtime and ensure efficient operations.</p>
                            <p>Rapid charging facilities enable quick turnarounds, enhancing productivity, while strategic route planning helps mitigate range anxiety and maximise vehicle utilisation. A robust charging infrastructure fosters confidence among businesses looking to transition to electric fleets, aligning with environmental goals, driving innovation towards a greener future.</p>
                            <p>In Zapmap’s EV charging statistics 2024, the end of January saw a total of 55,301 charging points across the UK which is a 46% increase since January 2023.</p>
                            <p style={{ position: 'relative', paddingBottom: '20.25%', height: 0, overflow: 'hidden' }}>
                                <iframe
                                    src="https://map.openchargemap.io/?mode=embedded"
                                    width="100%"
                                    height="300px"
                                    allowFullScreen
                                    style={{ border: 0, position: 'absolute', top: 0, left: 0, width: '100%', height: '300px' }}
                                    title="Open Charge Map"
                                ></iframe>
                            </p>
                        </div>
                    </section>

                    <section className="topbottom block-single-text align-left spacing-medium" style={{ order: 3 }}>
                        <div className="text">
                            <h2>Government Incentives and Grants</h2>
                            <p>Despite higher upfront costs of EVs in comparison to your combustion engine counterparts, the long-term savings from reduced fuel and maintenance expenses make EVs financially appealing for businesses. The UK Government’s grant on low-emission and electric vehicles can significantly offset initial purchase costs for eligible vehicles, making the transition to electric fleets more accessible and cost-effective.</p>
                            <p>Small Vans – 35% of the purchase (maximum contribution of £2,500) for small vans with a gross weight of less than 2500kg and produce less than 50g per km of CO2 emissions. The vehicle must also be able to travel at least 60 miles without producing any emissions.</p>
                            <p>Large Vans – 35% of the purchase price (maximum contribution of £5,000) for large vans with a gross weight between 2500-4250kg and produce les than 50g per km of CO2 emissions. The vehicle must also be able to travel at least 60 miles without producing any emissions.</p>
                            <p>Additional grants such as the Electric Vehicles Homecharge Scheme (EVHS), Workplace Charging Scheme (WCS) or the On-street Residential ChargePoint Scheme (ORCS) may assist individuals and businesses with residential and commercial charging points.</p>
                        </div>
                    </section>

                    <section className="block-columns-puff spacing-medium" style={{ order: 4 }}>
                        <div className="column image-left">
                            <div className="image">
                                <picture style={{ maxHeight: '400px' }}>
                                    <Image
                                        src={getCloudinaryUrl("/uploads/Electric-Vans-Resized (1)-image().png")}
                                        alt="Environmental Impact"
                                        width={960}
                                        height={732}
                                        style={{ width: 'auto', height: 'auto', maxHeight: '400px' }}
                                    />
                                </picture>
                            </div>
                            <div className="text">
                                <h2>Environmental Impact and Sustainability</h2>
                                <p>Electric vans play a crucial role in reducing greenhouse gas emissions and improving air quality. While not entirely carbon-neutral due to manufacturing processes, electric vans offer zero-exhaust emissions during operation, contributing to a significant reduction in a business’s overall carbon footprint.</p>
                                <p>Governmental departments and local institutions are taking a favourable approach to sustainability to mitigate their environmental impact and to combat climate change. International frameworks are providing the necessary guidance to reduce the effect of global warming from emission-based contributions, highlighting the importance of transitioning to cleaner transport solutions. The International Council on Clean Transportation has estimated that electric vans could reduce greenhouse gases by up to 90% in comparison to conventional combustion engines.</p>
                            </div>
                        </div>
                    </section>

                    <section className="topbottom block-accent-text block-accent-text--one-column align-left spacing-medium" style={{ order: 99 }}>
                        <div className="text theme-red">
                            <h2>Vanaways – Your Electric Van Expert</h2>
                            <p>Choosing electric vans not only aligns with environmental responsibility but also reflects a commitment to meeting consumer demand for sustainable products and services. At Vanaways, we specialise in assisting businesses with acquiring electric vans tailored to their specific needs, ensuring a hassle-free transition to sustainable transportation solutions.</p>
                            <p>Our expertise and personalised approach help businesses navigate the complexities of electric vehicle adoption, assessing whether it’s right for your business needs, enabling you to reap the benefits of lower operating costs and reduced environmental impact. Contact us for further information and a free no obligation quote!</p>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};
