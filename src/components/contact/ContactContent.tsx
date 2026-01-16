import React from 'react'
import { ContactHero } from './ContactHero'
import { OpeningHours } from './OpeningHours'
import { ContactLinks } from './ContactLinks'
import { ContactForm } from './ContactForm'
import { ContactInfoImage } from './ContactInfoImage'


export const ContactContent = () => {
    return (
        <div className="contact-page">

            <div className="contact-details">

                <div className="contact-info ctr-double">

                    <div className="contact-info-wrapper">
                        <ContactHero />
                        <div className="contact-info-inner">
                            <OpeningHours />
                            <ContactLinks />
                        </div>
                    </div>
                    <ContactInfoImage />
                </div>
                <ContactForm />
            </div>
        </div>
    )
}
