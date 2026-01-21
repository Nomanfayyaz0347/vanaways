'use client';

import React, { useState, useEffect } from 'react';

interface OpeningHoursModalProps {
    isOpen: boolean;
    onClose: () => void;
    content: string;
}

export const OpeningHoursModal: React.FC<OpeningHoursModalProps> = ({ isOpen, onClose, content }) => {
    const [shouldRender, setShouldRender] = useState(false);
    const [animationClass, setAnimationClass] = useState('ajs-out ajs-hidden');

    useEffect(() => {
        if (isOpen) {
            setShouldRender(true);
            // Double RAF to ensure browser paints the initial state (hidden) before transitioning
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    setAnimationClass('ajs-in');
                });
            });
        } else {
            setAnimationClass('ajs-out ajs-hidden');
            const timer = setTimeout(() => {
                setShouldRender(false);
            }, 300); // Matches the typical CSS transition duration
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    if (!shouldRender) return null;

    return (
        <div className={`alertify ajs-zoom ${animationClass}`} tabIndex={0} style={{ position: 'fixed', zIndex: 9999, top: 0, left: 0, right: 0, bottom: 0 }}>
            <div className="ajs-dimmer" style={{ opacity: 0.5 }} onClick={onClose}></div>
            <div className="ajs-modal" tabIndex={0}>
                <div className="ajs-dialog" tabIndex={0} style={{ maxWidth: '600px', margin: '5% auto' }}>
                    <button className="ajs-reset"></button>
                    <div className="ajs-commands">
                        <button className="ajs-close" onClick={onClose} aria-label="Close"></button>
                    </div>
                    <div className="ajs-header">Opening Times</div>
                    <div className="ajs-body">
                        <div className="ajs-content">
                            <div
                                className="opening-hours"
                                dangerouslySetInnerHTML={{ __html: content }}
                            />
                        </div>
                    </div>
                    <div className="ajs-footer">
                        <div className="ajs-primary ajs-buttons">
                            <button className="ajs-button ajs-ok" onClick={onClose}>Close</button>
                        </div>
                    </div>
                    <div className="ajs-handle"></div>
                    <button className="ajs-reset"></button>
                </div>
            </div>
        </div>
    );
};
