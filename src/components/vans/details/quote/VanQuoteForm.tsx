
'use client'

import React from 'react'

export const VanQuoteForm: React.FC = () => {
    return (
        <div className="quote-form">
            <h3>Get a Free Quote</h3>

            <form id="quote-form" className="quote-form">
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="name" className="visuallyhidden">Name <span className="required">*</span></label>
                        <input type="text" className="form-control" id="name" placeholder="Full Name *" name="name" required />
                    </div>
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="email" className="visuallyhidden">Email <span className="required">*</span></label>
                        <input type="email" className="form-control" id="email" placeholder="Email Address *" name="email" required />
                    </div>
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="telephone" className="visuallyhidden">Telephone <span className="required">*</span></label>
                        <input type="tel" className="form-control" id="telephone" placeholder="Telephone Number *" name="telephone" required />
                    </div>
                </div>
                <button className="button button-block button-large submit-enquiry" id="submit-enquiry" type="submit">
                    Send Enquiry
                </button>
                <p className="form-terms"><small>By submitting your enquiry you agree to our <a href="/legal/privacy-policy">Privacy (GDPR) Policy</a>.</small></p>
            </form>
        </div>
    )
}
