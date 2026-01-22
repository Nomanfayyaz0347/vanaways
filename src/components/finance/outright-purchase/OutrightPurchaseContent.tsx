import React from 'react';
import Image from 'next/image';
import { getCloudinaryUrl } from '@/lib/cloudinary';
import { GlobalContactForm } from "@/components/shared/GlobalContactForm";

export const OutrightPurchaseContent = () => {
    return (
        <div className="flexible-content about-page" id="main">
            <div className="ctr-double">
                <div className="flexible-content-inner">
                    <section className="block-accent-text block-accent-text--two-column align-left spacing-medium" style={{ order: 2 }}>
                        <div className="text theme-dark-blue">
                            <h2>Advantages&nbsp;</h2>
                            <ul>
                                <li>You own the vehicle.</li>
                                <li>Not tied to any form of finance agreement.</li>
                                <li>Can dispose of the vehicle at any time.</li>
                            </ul>
                        </div>
                        <div className="text theme-red">
                            <h2>Disadvantages</h2>
                            <ul>
                                <li>High initial outlay.</li>
                                <li>You have the risk on residual at point of selling.&nbsp;</li>
                            </ul>
                        </div>
                    </section>
                    <section className="topbottom block-columns-puff spacing-medium" style={{ order: 1 }}>
                        <div className="column image-left">
                            <div className="image">
                                <Image
                                    src={getCloudinaryUrl("/uploads/How Ford Changed The Game_ A History Of The Transit Van-image(960x732-crop).jpg")}
                                    alt="Outright Purchase"
                                    width={960}
                                    height={732}
                                    style={{ maxHeight: 'unset', width: 'auto', height: 'auto' }}
                                />
                            </div>
                            <div className="text">
                                <p>If you do not require any form of finance and are looking to simply just purchase a van outright, we can still help.&nbsp;</p>
                                <p>We purchase 1000s of vans a year and this gives us access to extremely competitive purchasing terms.</p>
                                <p>We also order large batches of vehicles in advance, enabling us to offer you quicker lead times or even vehicles available for immediate delivery.</p>
                            </div>
                        </div>
                    </section>
                </div>

            </div>
            <div className="guides-Form" style={{ marginTop: '60px' }}>
                <div className="guides-Form-main">
                    <div className='contact-section contact-details-form ctr-double'>
                        <GlobalContactForm title="Contact Us" />
                    </div>
                </div>
            </div>
        </div>
    );
};
