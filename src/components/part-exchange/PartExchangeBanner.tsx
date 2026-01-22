import Image from 'next/image';
import React from 'react';
import { getCloudinaryUrl } from '@/lib/cloudinary';

export const PartExchangeBanner = () => {
    return (
        <section className="full-header-ctr--alt full-header-overlay full-header-overlay--lighter full-header-overlay--extra ctr-double">
            <div className="full-header-intro full-header-intro--alt">
                <h1>Part Exchange</h1>
                <h2 className="subheading">Here at Vanaways we have a simple three step process to part exchange your current vehicle when you buy a new van.</h2>
                <div className="full-header-intro-text">
                    <p>Based on the information you provide us we can supply you with a no obligation quote and will settle any outstanding finance at the point of order. We always aim to be competitive on price, compared to other valuation websites – giving you more money to put towards a new van!</p>
                    <p>&nbsp;</p>
                    <p><a className="button button-hover" href="#form">Get a Free Evaluation</a></p>
                </div>
            </div>
            <div className="full-header-background--alt" id="full-header-background">
                <picture>
                    <Image
                        src={getCloudinaryUrl("/uploads/Mask Group 29-image().png")}
                        alt="Part Exchange"
                        width={810}
                        height={630}
                        style={{ objectFit: 'cover', height: '100%', maxWidth: '100%' }}
                        priority
                    />
                </picture>
                <div className="header-lines header-egg"></div>
                <div className="header-lines header-egg-2"></div>
            </div>
        </section>
    );
};
