import React from 'react'

const formContent = {
    title: "Drop Us a Message",
    paragraphs: [
        "Contact us today via the form below and give us all your requirements.\u00A0",
        "Looking to trade your old van in? Not a problem! Our\u00A0part-exchange\u00A0process ensures you get the best price for your existing vehicle and we’ll even take your old one away at the point of delivery for your new van.",
        "We offer free national delivery across the UK and won’t be beaten on price.\u00A0"
    ]
}

const formFields = [
    {
        row: [
            { id: 'name', type: 'text', placeholder: 'Full Name *', name: 'name', required: true, validate: 'full_name' }
        ]
    },
    {
        row: [
            { id: 'email', type: 'email', placeholder: 'Email Address *', name: 'email', required: true, validate: 'email_address' },
            { id: 'telephone', type: 'tel', placeholder: 'Telephone Number *', name: 'telephone', required: true, validate: 'telephone' }
        ]
    }
]

export const ContactForm = () => {
    return (
        <div className="contact-details-form ctr-double">
            <div className="contact-content">
                <div className="centered">
                    <h2>{formContent.title}</h2>
                    {formContent.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                    ))}
                </div>
                <form id="contact-form" className="contact-form">
                    {formFields.map((row, rowIdx) => (
                        <div key={rowIdx} className="form-row">
                            {row.row.map((field) => (
                                <div key={field.id} className="form-group">
                                    <label htmlFor={field.id} className="visuallyhidden">{field.placeholder.replace('*', '').trim()} <span className="required">*</span></label>
                                    <input
                                        data-validate={field.validate}
                                        type={field.type}
                                        className="form-control"
                                        id={field.id}
                                        placeholder={field.placeholder}
                                        name={field.name}
                                        required={field.required}
                                        suppressHydrationWarning
                                    />
                                </div>
                            ))}
                        </div>
                    ))}
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="message" className="visuallyhidden">Message</label>
                            <textarea id="message" className="form-control" placeholder="Type Your Message" name="comments"></textarea>
                        </div>
                    </div>
                    <button type="submit" className="button button-large" id="send-contact-form" suppressHydrationWarning>
                        <svg xmlns="http://www.w3.org/2000/svg" width="14.887" height="15.956" viewBox="0 0 14.887 15.956">
                            <g id="Group_7472" data-name="Group 7472" transform="translate(1 1)">
                                <path id="Path_10357" data-name="Path 10357" d="M9.946,14.956,7.107,8.343,1,5.269,13.887,1Z" transform="translate(-1 -1.001)" fill="#fff" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                                <line id="Line_91" data-name="Line 91" y1="6.297" x2="5.784" transform="translate(2.868 4.478)" fill="none" stroke="#e92a3e" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></line>
                            </g>
                        </svg>
                        Send Enquiry
                    </button>
                </form>
            </div>
        </div>
    )
}
