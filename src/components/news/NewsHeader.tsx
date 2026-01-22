import React from 'react'
import { getCloudinaryUrl } from '@/lib/cloudinary'

export const NewsHeader = () => {
    return (
        <section className="news full-header" style={{ backgroundImage: `url('${getCloudinaryUrl("/themes/vanaways/img/lines-overlay-7.svg")}')` }}>
            <div className="ctr-double">
                <div className="full-header-intro">
                    <div className="header-content">
                        <h1>Expert Knowledge At Your Fingertips</h1>
                    </div>
                </div>
            </div>
            {/* Keeping the road lines if they are part of the design system, though not in the snippet, they add the 'road' feel */}
            <div className="header-lines header-road"></div>
        </section>
    );
};
