import React from 'react';
import Image from 'next/image';
import { getCloudinaryUrl } from '@/lib/cloudinary';
import { GlobalContactForm } from "@/components/shared/GlobalContactForm";

export const HirePurchaseContent = () => {
    return (
        <div className="flexible-content about-page" id="main">
            <div className="ctr-double">
                <div className="flexible-content-inner">
                    <section className="block-accent-text block-accent-text--two-column align-left spacing-medium" style={{ order: 2 }}>
                        <div className="text theme-dark-blue">
                            <h2>Advantages</h2>
                            <ul>
                                <li>Fixed monthly cost.</li>
                                <li>Full ownership of the vehicle once all payments are made.</li>
                                <li>Flexible contract period options.</li>
                                <li>Ability to have a large final payment to keep monthly payments lower.</li>
                                <li>Low initial payment options</li>
                            </ul>
                        </div>
                        <div className="text theme-red">
                            <h2>Disadvantages</h2>
                            <ul>
                                <li>You are fully responsible for the resale of the vehicle and any potential risk on the residual.</li>
                                <li>No ability to return the vehicle.</li>
                            </ul>
                        </div>
                    </section>
                    <section className="topbottom block-columns-puff spacing-medium" style={{ order: 1 }}>
                        <div className="column image-left">
                            <div className="image">
                                <Image
                                    src={getCloudinaryUrl("/uploads/Revolutionise Your Fleet Management with Van Tracking Technology-image(960x732-crop).jpg")}
                                    alt="Hire Purchase"
                                    width={960}
                                    height={732}
                                    style={{ maxHeight: 'unset', width: 'auto', height: 'auto' }}
                                />
                            </div>
                            <div className="text">
                                <p>Hire Purchase is perfect for those who want to own the vehicle, the vehicle title will be transferred into your name upon completion of all contractual payments. You will be responsible for the depreciation and disposal of the vehicle.&nbsp;</p>
                                <p>By paying an initial payment, you have the ability to repay the balance over a number of affordable monthly payments. Once payments are completed a larger final payment can be made.&nbsp; &nbsp;</p>
                                <p>This product is often used by businesses who plan to keep the vehicle for a prolonged period or are looking to have converted.</p>
                                <p>The lender purchases the vehicle and grants you permission to use it while making payments, after which you will fully own the vehicle.</p>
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
