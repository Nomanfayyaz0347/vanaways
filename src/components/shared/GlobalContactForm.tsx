"use client";

import React, { useState } from 'react';
import Link from 'next/link';

interface GlobalContactFormProps {
    title?: string;
    description?: React.ReactNode;
    buttonText?: string;
    ajaxSubmit?: boolean;
    formId?: string;
}

export const GlobalContactForm = ({
    title,
    description,
    buttonText = "Send Enquiry",
    ajaxSubmit = true, // Defaulting to simulated ajax for better UX
    formId = "contact-form"
}: GlobalContactFormProps) => {
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        telephone: '',
        comments: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!ajaxSubmit) return; // If not ajax, let standard form submission happen (if we remove e.preventDefault) - but here we assume validation/processing.

        setStatus('submitting');

        // Simulate API call
        setTimeout(() => {
            console.log('Form submitted:', formData);
            setStatus('success');
            setFormData({ name: '', email: '', telephone: '', comments: '' });
        }, 1000);
    };

    if (status === 'success') {
        return (
            <div className="thank-you" style={{ textAlign: 'center', padding: '20px' }}>
                <h3>Thank You</h3>
                <p>A member of our team will be in touch as soon as possible</p>
                <button className="button button-small" onClick={() => setStatus('idle')} style={{ marginTop: '20px' }}>Send another message</button>
            </div>
        );
    }

    return (
        <>
            {title && <h1>{title}</h1>}
            {description && <div style={{ marginBottom: '20px' }}>{description}</div>}

            <form id={formId} className="contact-form" onSubmit={handleSubmit}>
                {/* Standard hidden fields for backend compatibility */}
                <input name="_token" type="hidden" value="1oWNAks4vtKHpb2wxfNAwiMFn5qsndsqockmrgg2" />
                <input name="g-recaptcha-response" type="hidden" />
                <input name="deal_type" type="hidden" />
                <input id="company" name="company" type="hidden" value="-" />
                <input id="forename" name="forename" type="hidden" value="" />
                <input id="surname" name="surname" type="hidden" value="" />

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="name" className="visuallyhidden">Name <span className="required">*</span></label>
                        <input
                            data-validate="full_name"
                            type="text"
                            className="form-control"
                            id="name"
                            placeholder="Full Name *"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            suppressHydrationWarning
                        />
                    </div>
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="email" className="visuallyhidden">Email <span className="required">*</span></label>
                        <input
                            data-validate="email_address"
                            type="email"
                            className="form-control"
                            id="email"
                            placeholder="Email Address *"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            suppressHydrationWarning
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="telephone" className="visuallyhidden">Telephone <span className="required">*</span></label>
                        <input
                            data-validate="telephone"
                            type="tel"
                            className="form-control"
                            id="telephone"
                            placeholder="Telephone Number *"
                            name="telephone"
                            required
                            value={formData.telephone}
                            onChange={handleChange}
                            suppressHydrationWarning
                        />
                    </div>
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="message" className="visuallyhidden">Message</label>
                        <textarea
                            id="message"
                            className="form-control"
                            placeholder="Type Your Message"
                            name="comments"
                            value={formData.comments}
                            onChange={handleChange}
                            suppressHydrationWarning
                        ></textarea>
                    </div>
                </div>
                <div className="contact-buttons">
                    <button className="button button-large" id="send-contact-form" type="submit" disabled={status === 'submitting'} suppressHydrationWarning>
                        {status === 'submitting' ? 'Sending...' : (
                            <>
                                <svg xmlns="http://www.w3.org/2000/svg" width="14.887" height="15.956" viewBox="0 0 14.887 15.956">
                                    <g id="Group_7472" data-name="Group 7472" transform="translate(1 1)">
                                        <path id="Path_10357" data-name="Path 10357" d="M9.946,14.956,7.107,8.343,1,5.269,13.887,1Z" transform="translate(-1 -1.001)" fill="#fff" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                                        <line id="Line_91" data-name="Line 91" y1="6.297" x2="5.784" transform="translate(2.868 4.478)" fill="none" stroke="#e92a3e" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></line>
                                    </g>
                                </svg>
                                {buttonText}
                            </>
                        )}
                    </button>
                    <p className="form-terms"><small>By submitting your enquiry you agree to our <Link href="/legal/privacy-policy">Privacy (GDPR) Policy</Link>.</small></p>
                </div>
            </form>
        </>
    );
};
