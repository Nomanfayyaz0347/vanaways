import React from 'react';
import Image from 'next/image';
import { getCloudinaryUrl } from '@/lib/cloudinary';
import { GlobalContactForm } from "@/components/shared/GlobalContactForm";

export const ContractHireContent = () => {
    return (
        <div className="flexible-content about-page" id="main">
            <div className="ctr-double">
                <div className="flexible-content-inner">
                    <section className="block-accent-text block-accent-text--two-column align-left spacing-medium" style={{ order: 2 }}>
                        <div className="text theme-dark-blue">
                            <h2>Advantages</h2>
                            <ul>
                                <li>With a fixed monthly cost, contract hire makes budgeting easy.&nbsp;</li>
                                <li>Flexible initial payments mean small initial outlay.</li>
                                <li>Low risk as it removes the uncertainty surrounding the future value.</li>
                                <li>If you’re VAT registered you can claim back 50% of the finance element and 100% on the service element.</li>
                                <li>Ability to run brand new vehicles, reducing potential issues and downtime.</li>
                                <li>Reduced fleet administration.</li>
                            </ul>
                        </div>
                        <div className="text theme-red">
                            <h2>Disadvantages</h2>
                            <ul>
                                <li>The contract is for a fixed period; it can be expensive to terminate (usually 50% of the remaining rentals).</li>
                                <li>There is no option for the company to own the vehicle.</li>
                                <li>Based on a pre-determined annual mileage, going over mileage will mean you are charged an excess mileage charge. You are however able to change your contract should your circumstances change.</li>
                                <li>You must look after the vehicle and return it in a well maintained condition otherwise you will be charged for any damage over and above that stated in the ‘Fair Wear and Tear Guide’</li>
                            </ul>
                        </div>
                    </section>
                    <section className="topbottom block-columns-puff spacing-medium" style={{ order: 1 }}>
                        <div className="column image-left">
                            <div className="image">
                                <Image
                                    src={getCloudinaryUrl("/uploads/Why Vans are the Ultimate Business Fleet Vehicle-image(960x732-crop).jpg")}
                                    alt="Contract Hire"
                                    width={960}
                                    height={732}
                                    style={{ maxHeight: 'unset', width: 'auto', height: 'auto' }}
                                />
                            </div>
                            <div className="text">
                                <p>Contract Hire is a simple and effective way to fund any number of vans. Contracts range from 24 to 60 months and are tailored to your requirements with bespoke initial payments and contracted mileages available.</p>
                                <p>With small initial rentals and fixed monthly costs, Contract Hire makes budgeting simple.</p>
                                <p>You have no risk on the residual value at the end of the contract, simply hand the van back and start again. Maintenance and recovery can also be included within the agreement.</p>
                                <p>Contract Hire is a simple and cost-effective way to fund any number of vehicles, not suitable for businesses that want to own the vehicle or use them in a manner that will cause large amounts of damage.</p>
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
