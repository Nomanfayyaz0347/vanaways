import React from 'react';
import { getCloudinaryUrl } from '@/lib/cloudinary';

export const ChargingElectricVansBanner = () => {
    return (
        <section className="guides-header full-header-ctr full-header-guide full-header-ctr--flexible full-header-ctr--short">
            <div
                className="full-header-background"
                id="full-header-background"
                // Fallback image used as the specific requested one was not found
                style={{ backgroundImage: `url('${getCloudinaryUrl("/uploads/ev-charging-banner.jpg")}')` }}
            >
            </div>
            <div className="full-header-intro ctr-double">
                <div className="full-header-intro-heading text-white">
                    <h1 className="centered">Charging Electric Vans</h1>
                    <div className="full-header-intro-text centered">
                        <p><em>Charging electric vans is a key factor for new electric van drivers. However, you don’t need to worry. Charging your electric van is easier than you may think. You need to be regularly recharging your electric van to keep driving. Therefore, it’s important to get clued up on charging your electric van.</em></p>
                    </div>
                </div>
            </div>
            <div className="header-lines header-road"></div>
        </section>
    );
};
