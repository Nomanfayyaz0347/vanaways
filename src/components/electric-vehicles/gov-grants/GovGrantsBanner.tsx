import React from 'react';
import { getCloudinaryUrl } from '@/lib/cloudinary';

export const GovGrantsBanner = () => {
    return (
        <section className="guides-header full-header-ctr full-header-guide full-header-ctr--flexible full-header-ctr--short">
            <div
                className="full-header-background"
                id="full-header-background"
                // Using the found PNG as it seems better than the requested likely-missing jpeg
                style={{ backgroundImage: `url('${getCloudinaryUrl("/uploads/ev-gov-grants-banner.jpg")}')` }}
            >
            </div>
            <div className="full-header-intro ctr-double">
                <div className="full-header-intro-heading text-white">
                    <h1 className="centered">Gov Grants</h1>
                    <div className="full-header-intro-text centered">
                        <p><em>In the UK, new electric vans are eligible for a plug-in vehicle grant. People looking to buy low-emission vans can get a discount. This is through a grant the government gives to dealerships and manufacturers. The whole idea is that the government puts money towards the purchase of zero-emissions vehicles. As a result, there is a cash incentive for people to switch to electric.</em></p>
                    </div>
                </div>
            </div>
            <div className="header-lines header-road"></div>
        </section>
    );
};
