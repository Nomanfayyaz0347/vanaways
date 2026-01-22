import Image from 'next/image';
import React from 'react';
import { getCloudinaryUrl } from '@/lib/cloudinary';

export const ParcelVansContent = () => {
    return (
        <div className="flexible-content about-page" id="main">
            <div className="ctr-double">
                <div className="flexible-content-inner">

                    <section className="block-columns-puff spacing-medium" style={{ order: 1 }}>
                        <div className="column column-single">
                            <div className="text">
                                <h2>Need a Parcel Van? We’ve Got You Covered!</h2>
                                <p>At Vanaways, we understand that finding the right parcel van is crucial for your business. That’s why we offer a wide selection of reliable, high-performance vans that meet your delivery and logistics needs. Whether you’re looking for fuel-efficient options, extra cargo space, or advanced technology features, we’ve got the perfect van to keep your operations moving smoothly.</p>
                                <h3>What Sets Us Apart?</h3>
                                <ul>
                                    <li><strong>Unmatched Variety:</strong> From compact city vans to large capacity vehicles, we have something to fit every requirement.</li>
                                    <li><strong>Competitive Pricing:</strong> We work hard to provide the best value so you can get the van you need without breaking the budget.</li>
                                    <li><strong>Expert Support:</strong> Our team is here to guide you through the selection process, ensuring you find the perfect match for your business.</li>
                                    <li><strong>Flexible Financing Options:</strong> We offer tailored financing solutions that make it easier for you to drive away with the right van.</li>
                                </ul>
                                <p>Start browsing our <a href="/vans">Vans</a> today and take your business to the next level with a reliable parcel van from Vanaways.</p>
                            </div>
                        </div>
                    </section>
                    <section className="topbottom block-columns-puff spacing-medium" style={{ order: 99 }}>
                        <div className="image image-grid image-grid--four-column">
                            <div className="image-wrapper">
                                <div className="image-overlay">
                                    <p><a className="button" href="http://localhost:3000/parcel-vans/amazon-parcel-vans">View Here</a></p>
                                </div>

                                <Image
                                    src={getCloudinaryUrl("/uploads/Slide-1-image(1440x1098-crop).png")}
                                    alt="Amazon Parcel Vans"
                                    width={1440}
                                    height={1098}
                                    style={{ width: '100%', height: 'auto' }}
                                />

                            </div>
                            <div className="image-wrapper">
                                <div className="image-overlay">
                                    <p><a className="button-accent button" href="http://localhost:3000/parcel-vans/dx-parcel-vans">View Here</a></p>
                                </div>

                                <Image
                                    src={getCloudinaryUrl("/uploads/Slide-5-image(1440x1098-crop).png")}
                                    alt="DX Parcel Vans"
                                    width={1440}
                                    height={1098}
                                    style={{ width: '100%', height: 'auto' }}
                                />

                            </div>
                            <div className="image-wrapper">
                                <div className="image-overlay">
                                    <p><a className="button" href="http://localhost:3000/parcel-vans/dhl-parcel-vans">View Here</a></p>
                                </div>

                                <Image
                                    src={getCloudinaryUrl("/uploads/Slide-2-image(1440x1098-crop).png")}
                                    alt="DHL Parcel Vans"
                                    width={1440}
                                    height={1098}
                                    style={{ width: '100%', height: 'auto' }}
                                />

                            </div>
                            <div className="image-wrapper">
                                <div className="image-overlay">
                                    <p><a className="button-accent button" href="http://localhost:3000/parcel-vans/parcel-force-parcel-vans">View Here</a></p>
                                </div>

                                <Image
                                    src={getCloudinaryUrl("/uploads/Slide-6-image(1440x1098-crop).png")}
                                    alt="Parcel Force Parcel Vans"
                                    width={1440}
                                    height={1098}
                                    style={{ width: '100%', height: 'auto' }}
                                />

                            </div>
                        </div>
                    </section>
                    <section className="topbottom block-columns-puff spacing-medium" style={{ order: 99 }}>
                        <div className="image image-grid image-grid--four-column">
                            <div className="image-wrapper">
                                <div className="image-overlay">
                                    <p><a className="button-accent button" href="http://localhost:3000/parcel-vans/dpd-parcel-vans">View Here</a></p>
                                </div>

                                <Image
                                    src={getCloudinaryUrl("/uploads/Slide-3-image(1440x1098-crop).png")}
                                    alt="DPD Parcel Vans"
                                    width={1440}
                                    height={1098}
                                    style={{ width: '100%', height: 'auto' }}
                                />

                            </div>
                            <div className="image-wrapper">
                                <div className="image-overlay">
                                    <p><a className="button" href="http://localhost:3000/parcel-vans/evri-parcel-vans">View Here</a></p>
                                </div>

                                <Image
                                    src={getCloudinaryUrl("/uploads/Slide-7-image(1440x1098-crop).png")}
                                    alt="Evri Parcel Vans"
                                    width={1440}
                                    height={1098}
                                    style={{ width: '100%', height: 'auto' }}
                                />

                            </div>
                            <div className="image-wrapper">
                                <div className="image-overlay">
                                    <p><a className="button-accent button" href="http://localhost:3000/parcel-vans/yodel-parcel-vans">View Here</a></p>
                                </div>

                                <Image
                                    src={getCloudinaryUrl("/uploads/Slide-4-image(1440x1098-crop).png")}
                                    alt="Yodel Parcel Vans"
                                    width={1440}
                                    height={1098}
                                    style={{ width: '100%', height: 'auto' }}
                                />

                            </div>
                            <div className="image-wrapper">
                                <div className="image-overlay">
                                    <p><a className="button" href="http://localhost:3000/parcel-vans/fedex-parcel-vans">View Here</a></p>
                                </div>

                                <Image
                                    src={getCloudinaryUrl("/uploads/Slide-8-image(1440x1098-crop).png")}
                                    alt="FedEx Parcel Vans"
                                    width={1440}
                                    height={1098}
                                    style={{ width: '100%', height: 'auto' }}
                                />

                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};
