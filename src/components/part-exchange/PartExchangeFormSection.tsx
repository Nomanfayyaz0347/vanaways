'use client';
import React, { useState } from 'react';
import Link from 'next/link';

export const PartExchangeFormSection = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission logic here
        setIsSubmitted(true);
    };

    return (
        <div className="about-page" style={{ backgroundColor: '#ffffff' }}>
            <div className="ctr-double">
                <div className="contact-details-form about-section about-section--form" id="form">
                    {!isSubmitted ? (
                        <div className="contact-content ctr-triple">
                            <div style={{ maxWidth: '780px', marginLeft: 'auto', marginRight: 'auto' }}>
                                <h1 style={{ textAlign: 'center' }}>Get a Free Evaluation!</h1>
                                <p style={{ textAlign: 'center' }}>&nbsp;</p>
                                <p style={{ textAlign: 'center' }}>Get a free evaluation for your van&apos;s part exchange and discover how much you can save on your purchase today.</p>
                            </div>
                            <form
                                style={{ maxWidth: '780px', marginLeft: 'auto', marginRight: 'auto' }}
                                id="contact-form"
                                className="contact-form part-exchange-form"
                                onSubmit={handleSubmit}
                            >
                                <input name="deal_type" type="hidden" />
                                <input id="form_type" name="form_type" type="hidden" value="Part Exchange" />
                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="name" className="visuallyhidden">Name <span className="required">*</span></label>
                                        <input data-validate="full_name" type="text" className="form-control" id="name" placeholder="Full Name *" name="name" required suppressHydrationWarning={true} />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="email" className="visuallyhidden">Email <span className="required">*</span></label>
                                        <input data-validate="email_address" type="email" className="form-control" id="email" placeholder="Email Address *" name="email" required suppressHydrationWarning={true} />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="telephone" className="visuallyhidden">Telephone <span className="required">*</span></label>
                                        <input data-validate="telephone" type="tel" className="form-control" id="telephone" placeholder="Telephone Number *" name="telephone" required suppressHydrationWarning={true} />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="registration" className="visuallyhidden">Registration <span className="required">*</span></label>
                                        <input type="text" className="form-control" id="registration" placeholder="Registration" name="registration" required suppressHydrationWarning={true} />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="mileage" className="visuallyhidden">Mileage</label>
                                        <input type="text" className="form-control" id="mileage" placeholder="Mileage" name="mileage" required suppressHydrationWarning={true} />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <button className="button button-large" id="send-contact-form" suppressHydrationWarning={true}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16.238" height="12.503" viewBox="0 0 16.238 12.503">
                                            <g id="Group_7948" data-name="Group 7948" transform="translate(-429.305 -1054.749)">
                                                <path id="Path_10537" data-name="Path 10537" d="M974.917,946.017l4.491,5.424,4.491-5.424" transform="translate(-507.148 2040.408) rotate(-90)" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path>
                                                <line id="Line_231" data-name="Line 231" x1="12" transform="translate(430.555 1061)" fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="2.5"></line>
                                            </g>
                                        </svg>
                                        Submit Evaluation
                                    </button>
                                    <p className="form-terms" style={{ alignSelf: 'center', marginLeft: '16px' }}>
                                        <small>By submitting your enquiry you agree to our <Link href="/legal/privacy-policy">Privacy (GDPR) Policy</Link>.</small>
                                    </p>
                                </div>
                            </form>
                        </div>
                    ) : (
                        <div className="thank-you" style={{ maxWidth: '780px', marginLeft: 'auto', marginRight: 'auto' }}>
                            <h1>Thank You</h1>
                            <p>A member of our team will be in touch as soon as possible</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
