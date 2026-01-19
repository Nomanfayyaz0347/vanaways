import Image from 'next/image';
import React from 'react';

export const ParcelVansBanner = () => {
    return (
        <section className="guides-header full-header-ctr full-header-guide full-header-ctr--flexible full-header-ctr--short">
            <div
                className="full-header-background"
                id="full-header-background"
                style={{ backgroundImage: "url('/uploads/AdobeStock_337982225-image(1523x762-crop).jpg')" }}
            >
            </div>
            <div className="full-header-intro ctr-double">
                <div className="full-header-intro-heading text-white">
                    <h1 className="centered">Parcel Vans</h1>
                    <div className="full-header-intro-text centered">
                    </div>
                </div>
            </div>
            <div className="header-lines header-road"></div>
        </section>
    );
};
