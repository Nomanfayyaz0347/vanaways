import React from 'react';
import { getCloudinaryUrl } from '@/lib/cloudinary';

export const UlezCazBanner = () => {
    return (
        <section className="guides-header full-header-ctr full-header-guide full-header-ctr--flexible full-header-ctr--short">
            <div
                className="full-header-background"
                id="full-header-background"
                // Fallback image used as the specific requested one was not found in the uploads directory
                style={{ backgroundImage: `url('${getCloudinaryUrl("/uploads/ev-ulez-caz-banner.jpg")}')` }}
            >
            </div>
            <div className="full-header-intro ctr-double">
                <div className="full-header-intro-heading text-white">
                    <h1 className="centered">ULEZ and CAZ in E-Vans</h1>
                    <div className="full-header-intro-text centered">
                        <p>It’s important your fleet is ready for more cities introducing Ultra Low Emissions Zones (ULEZ) and Clean Air Zones (CAZ). In the future, an electric van may be the only way to carry goods in Ultra Low Emissions Zones. Failing to drive an electric van in these areas could result in a financial penalty.</p>
                    </div>
                </div>
            </div>
            <div className="header-lines header-road"></div>
        </section>
    );
};
