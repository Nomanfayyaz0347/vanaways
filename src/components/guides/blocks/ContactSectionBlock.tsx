'use client';

import { GlobalContactForm } from "@/components/shared/GlobalContactForm";

export const ContactSectionBlock = () => {
    return (
        <div className="contact-section contact-details-form ctr-double">
            <div className="contact-section-inner contact-content">
                <GlobalContactForm
                    title="Contact Form"
                    description={<br />}
                />
            </div>
        </div>
    );
};
