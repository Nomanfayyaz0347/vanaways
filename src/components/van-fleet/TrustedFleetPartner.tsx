import React from 'react';
import Image from 'next/image';
import { getCloudinaryUrl } from '@/lib/cloudinary';

export const TrustedFleetPartner = () => {
    return (
        <div className="about-page ctr-double">
            <div className="about-section about-section--row about-section" id="section1">
                <div>
                    <h1>Trusted Fleet Partner</h1>
                    <p>&nbsp;</p>
                    <p>Looking for a new van fleet? At Vanaways, we understand that fleet procurement can be a challenging and time-consuming process, often detracting focus away from your day-to-day operations, affecting the overall efficiency and cost-effectiveness of your business.</p>
                    <p>We sell & lease brand new light commercial vehicles to SME & PLCs across the UK and offer all types of finance, service, maintenance, insurance & accident management plans. We can source and supply every make and model from all manufacturers utilising our industry network and bulk purchasing discounts; avoiding meetings and repetitive conversations with different professionals to find the right solution for your van fleet. If you’re looking for something a bit different check out our guide to Bespoke Builds for the ultimate personalisation.</p>
                </div>
                <div>
                    <Image
                        src={getCloudinaryUrl("/uploads/Vanaways-office-21-image(810x630-crop).png")}
                        alt="Van Fleets"
                        width={810}
                        height={630}
                        style={{ width: '100%', height: 'auto' }}
                    />
                </div>
            </div>
        </div>
    );
};
