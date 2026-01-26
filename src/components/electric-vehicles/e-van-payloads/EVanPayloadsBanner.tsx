import React from 'react';
import { getCloudinaryUrl } from '@/lib/cloudinary';

export const EVanPayloadsBanner = () => {
    return (
        <section className="guides-header full-header-ctr full-header-guide full-header-ctr--flexible full-header-ctr--short">
            <div
                className="full-header-background"
                id="full-header-background"
                style={{ backgroundImage: `url('${getCloudinaryUrl("/uploads/ev-payloads-banner.jpg")}')` }}
            >
            </div>
            <div className="full-header-intro ctr-double">
                <div className="full-header-intro-heading text-white">
                    <h1 className="centered">E-Van Payloads</h1>
                    <div className="full-header-intro-text centered">
                        <p>Just like diesel vans, electric vans have maximum payload regulations. Electric van payloads are similar to those of diesel vans, however, they’re not strictly the same. These maximum payload regulations apply to electric vans in the same way they do to diesel vans: the maximum payload must not be exceeded for safety reasons.</p>
                    </div>
                </div>
            </div>
            <div className="header-lines header-road"></div>
        </section>
    );
};
