'use client';
import React from 'react'
import { GlobalContactForm } from "@/components/shared/GlobalContactForm";

const formContent = {
    title: "Drop Us a Message",
    paragraphs: [
        "Contact us today via the form below and give us all your requirements.\u00A0",
        "Looking to trade your old van in? Not a problem! Our\u00A0part-exchange\u00A0process ensures you get the best price for your existing vehicle and we’ll even take your old one away at the point of delivery for your new van.",
        "We offer free national delivery across the UK and won’t be beaten on price.\u00A0"
    ]
}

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
                <GlobalContactForm />
            </div>
        </div>
    )
}
