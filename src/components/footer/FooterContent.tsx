'use client'

import Link from 'next/link'
import { SocialLinks } from './SocialLinks'
import { ContactDetails } from './ContactDetails'
import { GoogleReviews } from './GoogleReviews'
import { FooterLinks } from './FooterLinks'
import { PartnerLogos } from './partners/PartnerLogos'
import { FooterInfo } from './FooterInfo'
import { getCloudinaryUrl } from '@/lib/cloudinary'

export const FooterContent = () => {
    return (
        <footer className="site-footer">
            <div className="footer-links ctr-double">
                <Link className="footer-logo" href="/">
                    <img src={getCloudinaryUrl("/themes/vanaways/img/logos/logo.png")} alt="Vanaways" />
                </Link>
                <div className="footer-links-grid">
                    <div className="footer-links-grid-item">
                        <SocialLinks />
                        <ContactDetails />
                        <GoogleReviews />
                    </div>
                    <FooterLinks />
                </div>
            </div>

            <PartnerLogos />
            <FooterInfo />
        </footer>
    )
}
