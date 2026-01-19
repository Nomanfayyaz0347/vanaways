import React from 'react';
import { processItems } from './partExchangeData';

export const ProcessSection = () => {
    return (
        <div className="about-page ctr-double">
            <section className="about-section about-section--process usp-strip">
                <div className="usp-strip-content">
                    <div className="usp-strip-intro">
                        <h1 style={{ textAlign: 'center' }}>The Process</h1>
                    </div>
                    <div className="usp-list usp-list--three-column">
                        {processItems.map((item, index) => (
                            <div key={index} className={`usp-list-item ${index < processItems.length - 1 ? 'usp-list-item--line' : ''}`}>
                                <div className="usp-list-item-icon">
                                    {item.icon}
                                </div>
                                <div className="usp-list-item-text">
                                    <h3 className="text-highlight">{item.step}</h3>
                                    <p dangerouslySetInnerHTML={{ __html: item.text }} />
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="usp-strip-bottom">
                        <a className="button button-hover" href="#form">Get a Free Evaluation</a>
                    </div>
                </div>
            </section>
        </div>
    );
};
