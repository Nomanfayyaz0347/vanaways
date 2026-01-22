import React from 'react';
import Image from 'next/image';
import { getCloudinaryUrl } from '@/lib/cloudinary';

export const VanFleetBanner = () => {
    return (
        <section className="full-header-ctr--alt full-header-overlay full-header-ctr--dark full-header-ctr--column full-header-overlay--extra ctr-double">
            <div className="full-header-intro full-header-intro--alt">
                <h1 className="centered">Van Fleets</h1>
                <div className="full-header-intro-text">
                    <p style={{ textAlign: 'center' }}>
                        <a className="button button-hover" href="#section1">Find Out More</a>
                    </p>
                </div>
            </div>
            <div className="full-header-background full-header-background--alt" id="full-header-background">
                <Image
                    src={getCloudinaryUrl("/uploads/isolated-delivery-three-vans-3d-illustration-image().png")}
                    alt="Van Fleets"
                    width={810}
                    height={630}
                    style={{ width: 'auto', height: 'auto' }}
                    priority
                />
            </div>
            <div className="header-lines header-road"></div>
        </section>
    );
};
