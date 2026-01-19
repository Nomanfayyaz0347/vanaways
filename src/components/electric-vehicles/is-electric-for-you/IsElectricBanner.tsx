import React from 'react';

export const IsElectricBanner = () => {
    return (
        <section className="guides-header full-header-ctr full-header-guide full-header-ctr--flexible full-header-ctr--short">
            <div
                className="full-header-background"
                id="full-header-background"
                // Fallback image used as the specific requested one was not found in the uploads directory
                style={{ backgroundImage: "url('/uploads/Is-Electric-The-Right-Choice-for-you-Hero-Image-image().png')" }}
            >
            </div>
            <div className="full-header-intro ctr-double">
                <div className="full-header-intro-heading text-white">
                    <h1 className="centered">Is Electric For You?</h1>
                    <div className="full-header-intro-text centered">
                    </div>
                </div>
            </div>
            <div className="header-lines header-road"></div>
        </section>
    );
};
