
import React from 'react'
import { getCloudinaryUrl } from '@/lib/cloudinary'

export const InsuranceHeader = () => {
    return (
        <section className="van-insurance full-header-ctr full-header-guide full-header-ctr--flexible full-header-ctr--medium full-header-ctr--no-overlay">
            <div
                className="full-header-background"
                id="full-header-background"
                style={{ backgroundImage: `url('${getCloudinaryUrl("/uploads/van-insurance.png")}')` }}
            ></div>
            <div className="full-header-intro ctr-double">
                <div className="full-header-intro-heading text-white">
                    <h1 className="centered">VAN INSURANCE</h1>
                    <div className="full-header-intro-text centered"></div>
                </div>
            </div>
            <div className="header-lines header-road"></div>
        </section>
    );
};
