
"use client";

import React, { useState, useMemo } from 'react';
import { faqData, FAQCategory, FAQItem } from './FAQData';
import { IconBeforeYouBuy, IconOrderingYourVan, IconPartExchange, IconGeneral } from './FAQIcons';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';

const iconMap: Record<string, React.ReactNode> = {
    "faq-1": <IconBeforeYouBuy />,
    "faq-2": <IconOrderingYourVan />,
    "faq-3": <IconPartExchange />,
    "faq-4": <IconGeneral />
};

const FAQHeader = ({ searchTerm, setSearchTerm }: { searchTerm: string, setSearchTerm: (term: string) => void }) => {
    return (
        <div className="faq-page-header">
            <div className="ctr-triple">
                <h1>FAQs</h1>
                <p>Our FAQs cover everything you need to know, from financing options and ordering to part exchange and valuations, ensuring a smooth buying experience.</p>
                <form onSubmit={(e) => e.preventDefault()}>
                    <div className="form-group">
                        <label htmlFor="faq-search" className="visuallyhidden">Search:</label>
                        <input
                            type="search"
                            name="search"
                            id="faq-search"
                            className="form-control"
                            placeholder="Search our FAQs"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button
                            className="button button-square"
                            id="faq-search-btn"
                            suppressHydrationWarning={true}
                        >
                            <span>Search</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const FAQNav = () => {
    return (
        <section className="faq-nav ctr-triple">
            {faqData.map((category) => (
                <a key={category.id} className="faq-nav-item" href={`#${category.id}`}>
                    {iconMap[category.id]}
                    <div>
                        <h3 className="h2">{category.title}</h3>
                        <p>{category.description}</p>
                    </div>
                </a>
            ))}
        </section>
    );
};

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
                    <div style={{ padding: '20px 30px' }}>
                        <p className="whitespace-pre-line">{item.answer}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const FAQSection = ({ category }: { category: FAQCategory }) => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleItem = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="faq-section" id={category.id}>
            <div className="ctr-triple">
                <div className="faq-section-header">
                    <h2>
                        {/* Reusing the icon purely as visual, simpler scaling can be applied via CSS if needed */}
                        <div style={{ transform: 'scale(0.6)', transformOrigin: 'left center', display: 'inline-block', verticalAlign: 'middle', marginRight: '10px' }}>
                            {iconMap[category.id]}
                        </div>
                        <span>{category.title}</span>
                    </h2>
                </div>
                <div className="faq-list">
                    {category.items.map((item, index) => (
                        <AccordionItem
                            key={index}
                            item={item}
                            isOpen={openIndex === index}
                            onClick={() => toggleItem(index)}
                            id={`${category.id}-opt${index}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

const SearchResults = ({ results, onClose }: { results: FAQItem[], onClose: () => void }) => {
    const [openIndices, setOpenIndices] = useState<number[]>([]);

    const toggleItem = (index: number) => {
        if (openIndices.includes(index)) {
            setOpenIndices(openIndices.filter(i => i !== index));
        } else {
            setOpenIndices([...openIndices, index]);
        }
    };

    return (
        <div className="ctr-triple" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
            <div className="search-results-container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h3 className="h2">Search Results</h3>
                    <button onClick={onClose} style={{ fontSize: '24px', background: 'none', border: 'none', cursor: 'pointer' }}>x</button>
                </div>

                {results.length === 0 ? (
                    <div id="no-results">No results found</div>
                ) : (
                    <div className="faq-list">
                        {results.map((item, index) => (
                            <AccordionItem
                                key={index}
                                item={item}
                                isOpen={openIndices.includes(index)}
                                onClick={() => toggleItem(index)}
                                id={`search-opt${index}`}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export const FAQPageContent = () => {
    const [searchTerm, setSearchTerm] = useState("");

    const searchResults = useMemo(() => {
        if (!searchTerm) return [];
        const lowerTerm = searchTerm.toLowerCase();
        const results: FAQItem[] = [];
        faqData.forEach(cat => {
            cat.items.forEach(item => {
                if (item.question.toLowerCase().includes(lowerTerm) || item.answer.toLowerCase().includes(lowerTerm)) {
                    results.push(item);
                }
            });
        });
        return results;
    }, [searchTerm]);

    return (
        <div className="faq-page">
            <FAQHeader searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

            {searchTerm ? (
                <SearchResults results={searchResults} onClose={() => setSearchTerm("")} />
            ) : (
                <>
                    <FAQNav />
                    <div className="faq-wrapper">
                        {faqData.map(category => (
                            <FAQSection key={category.id} category={category} />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};
