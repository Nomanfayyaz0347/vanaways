'use client';
import { useState } from 'react';

export const ContactSectionBlock = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        telephone: '',
        comments: ''
    });
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');

        // Simulate API call
        // In a real app, this would be a POST request to an API endpoint
        setTimeout(() => {
            console.log('Form submitted:', formData);
            setStatus('success');
            setFormData({ name: '', email: '', telephone: '', comments: '' });
        }, 1000);
    };

    return (
        <div className="contact-section contact-details-form ctr-double">
            <div className="contact-section-inner contact-content">
                <h1>Contact Form</h1>
                <br />
                {status === 'success' ? (
                    <div className="thank-you" style={{ maxWidth: '780px', marginLeft: 'auto', marginRight: 'auto', textAlign: 'center' }}>
                        <h1>Thank You</h1>
                        <br />
                        <p>A member of our team will be in touch as soon as possible</p>
                        <br />
                        <button className="button button-small" onClick={() => setStatus('idle')}>Send another message</button>
                    </div>
                ) : (
                    <form id="contact-form" className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="name" className="visuallyhidden">Name <span className="required">*</span></label>
                                <input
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
                            {/* Empty form-row in original HTML, kept for structure matching */}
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
                            <button className="button button-large" id="send-contact-form" disabled={status === 'submitting'} suppressHydrationWarning>
                                {status === 'submitting' ? 'Sending...' : (
                                    <>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14.887" height="15.956" viewBox="0 0 14.887 15.956">
                                            <g id="Group_7472" data-name="Group 7472" transform="translate(1 1)">
                                                <path id="Path_10357" data-name="Path 10357" d="M9.946,14.956,7.107,8.343,1,5.269,13.887,1Z" transform="translate(-1 -1.001)" fill="#fff" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                                                <line id="Line_91" data-name="Line 91" y1="6.297" x2="5.784" transform="translate(2.868 4.478)" fill="none" stroke="#e92a3e" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                                            </g>
                                        </svg>
                                        Send Enquiry
                                    </>
                                )}
                            </button>
                            <p className="form-terms"><small>By submitting your enquiry you agree to our <a href="/legal/privacy-policy">Privacy (GDPR) Policy</a>.</small></p>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};
