import Image from 'next/image';
import React from 'react';
import { getCloudinaryUrl } from '@/lib/cloudinary';

export const OutstandingFinanceSection = () => {
    return (
        <div className="about-page" style={{ backgroundColor: '#f5f6f7' }}>
            <div className="ctr-double">
                <div className="about-section about-section--row about-section--row-reverse">
                    <div>
                        <h1>Outstanding Finance</h1>
                        <p>&nbsp;</p>
                        <p>There can be a lot of confusion surrounding whether you can trade in a van that has outstanding finance, and whether this has an effect on your financial commitment to purchasing a new vehicle.</p>
                        <p>Depending on the type of finance option used, it’s important to remember that ownership of the vehicle isn’t assumed until the final payment has been made. In order to end your current agreement to purchase a new van, a settlement figure will need to be supplied by your lender.</p>
                        <p>Here at Vanaways we will settle any outstanding finance you may have on your old van. If you have any equity left from the settlement, this can be used towards your deposit with us for a new van.</p>
                    </div>
                    <picture>
                        <Image
                            src={getCloudinaryUrl("/uploads/high-angle-delivery-service-man-talking-phone-image(810x630-crop).png")}
                            alt="Part Exchange"
                            width={810}
                            height={630}
                            style={{ width: '100%', height: 'auto' }}
                        />
                    </picture>
                </div>
            </div>
        </div>
    );
};
