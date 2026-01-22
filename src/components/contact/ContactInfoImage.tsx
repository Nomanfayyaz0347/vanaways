import React from 'react'
import { getCloudinaryUrl } from '@/lib/cloudinary'

export const ContactInfoImage = () => {
    return (
        <div className="contact-info-img">
            <picture>
                <img src={getCloudinaryUrl("/themes/vanaways/img/contact-img.png")} alt="Contact Page" loading="lazy" width="800" height="600" />
            </picture>
        </div>
    )
}
