"use client";

import React, { useState } from 'react';
import { GlobalContactForm } from "@/components/shared/GlobalContactForm";

interface FAQItem {
    question: string;
    answer: string;
}

const fleetFaqData: FAQItem[] = [
    {
        question: "Do you deliver nationwide?",
        answer: "We offer free nationwide delivery across the UK. Most of our fleet customers have multiple site locations, so we will co-ordinate a smooth and efficient delivery to their preferred location."
    },
    {
        question: "What vehicles do you offer?",
        answer: "Due to our industry connections, we can offer all manufacturing makes, models, shapes and sizes. From small panel vans, to pickups, all the way to bespoke conversions such as tippers, low loaders and lutons."
    },
    {
        question: "Can you supply and fit accessories?",
        answer: "Many of our customers have specific requirements such as utility spec conversions, welfare units, and different racking configurations which we can supply and fit to the vehicles either prior or post delivery; ensuring the vehicles are ready to hit the ground running once delivered!"
    },
    {
        question: "Can you build vans bespoke to my requirements?",
        answer: "Yes! We work with manufacturer approved conversion specialists to make sure that the vehicles meet our customers exact requirements, wherever they may be in the country."
    },
    {
        question: "Do you offer finance, or can I use my own funding?",
        answer: "We offer Hire Purchase, Lease Purchase, Finance Lease, and Contract Hire through our panel of main lenders including the UK’s leading banks. We also work with a handful of Finance brokers who assist with sub prime lending and organising credit lines for our customers. If you would prefer to use your own funding you can, and we will still supply you with the vehicles."
    },
    {
        question: "I have a fleet of vehicles, can you take them in part exchange?",
        answer: "Yes! We can help businesses replace their existing vehicles with our brand new ones. There has been a huge increase in the demand for part exchange with the increase in CAZ and ULEZ zones across the UK. We will collect your vehicles upon delivery of your new vans and will always provide a competitive trade-in offer."
    },
    {
        question: "Do you offer service and maintenance packages to fit my running costs?",
        answer: "We are able to offer full service, maintenance, repair and accident management solutions to keep your fleet operational at all times, to minimise downtime off the road! We aim to be your “one stop shop” fleet solution, to ensure you have all bases covered when it comes to operating an efficient and cost effective fleet."
    }
];

const AccordionItem = ({ item, isOpen, onClick, id }: { item: FAQItem, isOpen: boolean, onClick: () => void, id: string }) => {
    return (
        <div className={`mobile-accordion mobile-accordion--desktop ctr-double no-close no-scroll ${isOpen ? 'active' : ''}`}>
            <h3
                className="mobile-accordion-header"
                onClick={onClick}
                style={{ cursor: 'pointer' }}
                aria-controls={`${id}-panel`}
                id={`${id}-title`}
            >
                {item.question} <span className="plus"></span>
            </h3>
            <div
                className="mobile-accordion-wrapper"
                id={`${id}-panel`}
                aria-labelledby={`${id}-title`}
                style={{
                    display: 'grid',
                    gridTemplateRows: isOpen ? '1fr' : '0fr',
                    transition: 'grid-template-rows 0.3s ease-out'
                }}
            >
                <div style={{ overflow: 'hidden' }}>
                    <div style={{ paddingBottom: '20px' }}>
                        <p>{item.answer}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export const FleetFAQContact = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleItem = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="about-page ctr-double">
            <div className="about-section about-section--row">
                <div className="faq-section">
                    <div className="faq-section-intro">
                        <h1>Fleet FAQs</h1>
                        <br />
                    </div>
                    <div className="faq-list" id="faq-list">
                        {fleetFaqData.map((item, index) => (
                            <AccordionItem
                                key={index}
                                item={item}
                                isOpen={openIndex === index}
                                onClick={() => toggleItem(index)}
                                id={`opt${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
                <div className="contact-section">
                    <div className="contact-section-intro">
                        <GlobalContactForm
                            title="Get in touch with us to see how we can assist your fleet acquisition!"
                            description={<br />}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};
