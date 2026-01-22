import React from 'react';
import Image from 'next/image';
import { getCloudinaryUrl } from '@/lib/cloudinary';
import { GlobalContactForm } from "@/components/shared/GlobalContactForm";

export const FinanceLeaseContent = () => {
    return (
        <>
            <div className="flexible-content about-page" id="main">
                <div className="ctr-double">
                    <div className="flexible-content-inner">
                        <section className="block-accent-text block-accent-text--two-column align-left spacing-medium" style={{ order: 2 }}>
                            <div className="text theme-dark-blue">
                                <h2>Advantages</h2>
                                <ul>
                                    <li>Flexible contract periods, normally 24 - 60 months.&nbsp;</li>
                                    <li>Potential to profit from reselling at end of agreement.</li>
                                    <li>VAT reclaimable on the rentals.&nbsp;</li>
                                    <li>Low initial outlay with flexible initial payment options.&nbsp;</li>
                                    <li>Option to have large final payment to keep monthly payments low.&nbsp;</li>
                                    <li>Finance Lease is an on balance sheet funding method.&nbsp;</li>
                                </ul>
                            </div>
                            <div className="text theme-red">
                                <h2>Disadvantages</h2>
                                <ul>
                                    <li>You will not own the vehicle; you will need to resell to a third party.</li>
                                    <li>Fixed contract period, charges will apply if you want to exit the agreement early.</li>
                                    <li>There is an element of risk due to being financially resposbile for any loss on the future residual value.&nbsp;</li>
                                </ul>
                                <p>&nbsp;</p>
                            </div>
                        </section>
                        <section className="topbottom block-columns-puff spacing-medium" style={{ order: 1 }}>
                            <div className="column image-left">
                                <div className="image">
                                    <Image
                                        src={getCloudinaryUrl("/uploads/A Vanaways Guide To Finding The Best New Van Deals-image(960x732-crop).jpg")}
                                        alt="Finance Lease"
                                        width={960}
                                        height={732}
                                        style={{ maxHeight: 'unset', width: 'auto', height: 'auto' }}
                                    />
                                </div>
                                <div className="text">
                                    <p>Finance Lease is a flexible leasing option, much like Contract Hire it&apos;s based on a fixed contract period, set mileage and initial payment giving you a fixed monthly cost.</p>
                                    <p>The vehicle is not returned to the funder though and needs to be sold to a third party at the end of the contract, this means there is no end of contract charges should the vehicle be damaged or over agreed mileage.</p>
                                    <p>Most agreements have a final balloon payment due, this is set by the funder to be in line with the projected residual value, should the resale value be lower than the final payment due, you will be liable for the difference, should it be higher you will retain any profit.</p>
                                    <p>A very popular way to lease commercial vehicles due to its flexibility and ability to negate end of contract charges associated with contract hire.</p>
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

        </>
    );
};
