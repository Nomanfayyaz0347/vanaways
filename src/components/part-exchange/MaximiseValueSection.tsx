import React from 'react';
import { maximiseValueTips } from './partExchangeData';

export const MaximiseValueSection = () => {
    return (
        <section className="usp-strip usp-strip--horizontal" style={{ backgroundColor: '#f5f6f7' }}>
            <div className="usp-strip-content">
                <div className="ctr-double">
                    <div className="usp-strip-intro">
                        <h1 style={{ textAlign: 'center' }}>How to maximise your part exchange value?</h1>
                    </div>
                    <div className="usp-list">
                        {maximiseValueTips.map((item, index) => (
                            <div key={index} className="usp-list-item">
                                <div className="usp-list-item-icon">
                                    {item.icon}
                                </div>
                                <div className="usp-list-item-text">
                                    <h3 className="text-highlight">{item.title}</h3>
                                    <p>{item.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
