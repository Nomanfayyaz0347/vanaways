'use client'

import React from 'react'
import Link from 'next/link'

interface NewsletterField {
    name: string;
    type: string;
    placeholder?: string;
    id: string;
    required?: boolean;
    value?: string;
    hidden?: boolean;
    dataValidate?: string;
    className?: string; // Allow custom class names
}

const newsletterFields: NewsletterField[] = [
    { name: '_token', type: 'hidden', id: 'token', value: 'gLht5UoFbpUhT5mIER73Xb9soGfdGjRII6ICNlDO', hidden: true },
    { name: 'deal_type', type: 'hidden', id: 'deal_type', hidden: true },
    { name: 'company', type: 'hidden', id: 'newsletter-company', value: '-', hidden: true },
    { name: 'forename', type: 'hidden', id: 'newsletter-forename', value: '', hidden: true },
    { name: 'surname', type: 'hidden', id: 'newsletter-surname', value: '', hidden: true },
    {
        name: 'newsletterName',
        type: 'text',
        placeholder: 'Name *',
        id: 'newsletter-name',
        required: true,
        dataValidate: 'email_name',
        className: 'form-control'
    },
    {
        name: 'newsletterEmail',
        type: 'email',
        placeholder: 'Email Address *',
        id: 'newsletter-email',
        required: true,
        dataValidate: 'email_address',
        className: 'form-control'
    }
];

export const Newsletter = () => {
    return (
        <div className="footer-newsletter">
            <div className="ctr-triple">
                <div className="footer-newsletter-inner">
                    <div className="footer-newsletter-inner-intro">
                        <h2 className="h1">Subscribe to Our Newsletter</h2>
                        <p>Stay updated on the latest van deals, exclusive offers, tips and guides. Subscribe to the Vanaways newsletter for all things van life, straight to your inbox.</p>
                    </div>
                    <form className="form footer-newsletter-form" action="https://vanaways.co.uk/newsletter" method="POST">
                        {/* Render hidden fields first */}
                        {newsletterFields.filter(f => f.hidden).map((field, index) => (
                            <input key={index} name={field.name} type={field.type} value={field.value} id={field.id} />
                        ))}

                        <div className="form-row">
                            {/* Render visible input fields */}
                            {newsletterFields.filter(f => !f.hidden).map((field, index) => (
                                <div key={index} className="form-group">
                                    <label htmlFor={field.id} className="visuallyhidden">{field.placeholder?.replace(' *', '')}</label>
                                    <input
                                        suppressHydrationWarning
                                        data-validate={field.dataValidate}
                                        type={field.type}
                                        className={field.className}
                                        name={field.name}
                                        id={field.id}
                                        placeholder={field.placeholder}
                                    />
                                </div>
                            ))}
                            <div className="form-group">
                                <button suppressHydrationWarning className="button button-square button-hover button-newsletter" id="email-signup">
                                    <span>Subscribe</span>
                                </button>
                            </div>
                        </div>
                    </form>
                    <div className="footer-newsletter-inner-privacy">
                        <div className="form-group">
                            <p className="v-error v-error-consent hidden">You must agree to the Privacy Policy</p>
                            <div className="checkbox-group">
                                <label className="checkbox">
                                    <span className="checkbox__input">
                                        <input id="newsletter_consent" className="form-control checkbox-css" required name="newsletter_consent" type="checkbox" value="newsletter_consent" />
                                        <span className="checkbox__control">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="8.262" height="6.061" viewBox="0 0 8.262 6.061">
                                                <path id="Path_333" data-name="Path 333" d="M9647.408,603.1l1.891,1.891,4.25-4.25" transform="translate(-9646.348 -599.682)" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                                            </svg>
                                        </span>
                                    </span>
                                    <span className="radio__label">I have read and understand Vanaways <Link href="/legal/privacy-policy" className="text-link">Privacy Policy</Link></span>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
