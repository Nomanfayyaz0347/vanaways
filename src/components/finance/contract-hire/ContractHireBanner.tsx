import React from 'react';

export const ContractHireBanner = () => {
    return (
        <section className="guides-header full-header-ctr full-header-guide full-header-ctr--flexible full-header-ctr--short">
            <div
                className="full-header-background"
                id="full-header-background"
                // Using a placeholder/similar image since the exact file was not found in listing
                style={{ backgroundImage: "url('/uploads/AdobeStock_207806092 (1)-image().jpg" }}
            >
            </div>
            <div className="full-header-intro ctr-double">
                <div className="full-header-intro-heading text-white">
                    <h1 className="centered">Contract Hire</h1>
                    <div className="full-header-intro-text centered">
                    </div>
                </div>
            </div>
            <div className="header-lines header-road"></div>
        </section>
    );
};
