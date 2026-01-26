
'use client';

import { positions } from "@/components/join-our-team/positionsData";
import { useState, useEffect } from "react";

export const OpenPositions = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    if (!isMounted) {
        return null; // Avoid hydration mismatch
    }

    return (
        <div className="open-positions-list">
            {positions.map((pos, idx) => {
                const isOpen = openIndex === idx;
                return (
                    <div
                        key={idx}
                        className={`join-our-team mobile-accordion mobile-accordion--desktop ctr-double no-close no-scroll ${isOpen ? 'active' : ''}`}
                    >
                        <h3
                            className="mobile-accordion-header"
                            onClick={() => toggleAccordion(idx)}
                            style={{ cursor: 'pointer' }}
                        >
                            {pos.title} <span className="plus"></span>
                        </h3>
                        <div
                            className="mobile-accordion-wrapper "
                            style={{
                                display: 'grid',
                                gridTemplateRows: isOpen ? '1fr' : '0fr',
                                transition: 'grid-template-rows 0.3s ease-out'
                            }}
                        >
                            <div style={{ overflow: 'hidden' }}>
                                <div style={{ padding: '20px 30px', color: '#333' }}>
                                    <p className="mb-4">{pos.description}</p>

                                    <div className="mb-4">
                                        <h4 className="font-semibold mb-2">Responsibilities</h4>
                                        <ul className="list-disc pl-5">
                                            {pos.responsibilities.map((item, i) => <li key={i}>{item}</li>)}
                                        </ul>
                                    </div>

                                    <div className="mb-4">
                                        <h4 className="font-semibold mb-2">Skills Required</h4>
                                        <ul className="list-disc pl-5">
                                            {pos.skills.map((item, i) => <li key={i}>{item}</li>)}
                                        </ul>
                                    </div>

                                    <div className="mb-4">
                                        <h4 className="font-semibold mb-2">Experience Required</h4>
                                        <p>{pos.experience}</p>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                        <div>
                                            <h4 className="font-semibold mb-2">Job Type</h4>
                                            <p>{pos.jobType}</p>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold mb-2">Schedule</h4>
                                            <p>{pos.schedule}</p>
                                        </div>
                                    </div>

                                    <div className="mb-4">
                                        <h4 className="font-semibold mb-2">Salary</h4>
                                        <ul className="list-disc pl-5">
                                            {pos.salary.map((item, i) => <li key={i}>{item}</li>)}
                                        </ul>
                                    </div>

                                    <div className="mb-4">
                                        <h4 className="font-semibold mb-2">Benefits</h4>
                                        <ul className="list-disc pl-5">
                                            {pos.benefits.map((item, i) => <li key={i}>{item}</li>)}
                                        </ul>
                                    </div>

                                    {pos.pdfLink && (
                                        <div className="mt-4">
                                            <a
                                                href={pos.pdfLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="button button-small"
                                            >
                                                Download Job Description
                                            </a>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};
