
'use client'

import React, { useEffect, useState } from 'react'
import { getCloudinaryUrl } from '@/lib/cloudinary'
import './PageLoader.css'

export const PageLoader = () => {
    const [hidden, setHidden] = useState(false)

    useEffect(() => {
        const hideLoader = () => {
            setTimeout(() => {
                setHidden(true)
            }, 10) // Small delay to ensure smooth transition
        }

        if (document.readyState === 'complete') {
            hideLoader()
        } else {
            window.addEventListener('load', hideLoader)
            return () => window.removeEventListener('load', hideLoader)
        }
    }, [])

    return (
        <div className={`loader-ctr ${hidden ? 'hidden' : ''}`}>
            <div className="loader">
                {/* Loader content if any */}
            </div>
            {/* Replacement for :after pseudo-element to allow dynamic src */}
            <div
                className="loader-bg"
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundImage: `url('${getCloudinaryUrl('/themes/vanaways/img/lines-overlay-5.svg')}')`,
                    backgroundPosition: 'center',
                    backgroundSize: '30%',
                    backgroundRepeat: 'no-repeat',
                    zIndex: 2,
                    animation: 'pulse 1s infinite'
                }}
            />

            <div className="ie-message visuallyhidden" id="ie-message">
                <h3 className="bold">Your web browser is out of date.</h3>
                <p>Update your browser for more security, speed and the best experience on this site.</p>
                <div className="ie-message-logos">
                    <a className="ie-message-logo" href="https://www.mozilla.org/en-GB/firefox/new/">
                        <img src={getCloudinaryUrl("/themes/vanaways/img/logos/browsers/firefox.png")} alt="Download Firefox" />
                        <span>Firefox</span>
                    </a>
                    <a className="ie-message-logo" href="https://www.google.com/intl/en_uk/chrome/">
                        <img src={getCloudinaryUrl("/themes/vanaways/img/logos/browsers/chrome.png")} alt="Download Chrome" />
                        <span>Chrome</span>
                    </a>
                    <a className="ie-message-logo" href="https://brave.com/download/">
                        <img src={getCloudinaryUrl("/themes/vanaways/img/logos/browsers/brave.png")} alt="Download Brave" />
                        <span>Brave</span>
                    </a>
                    <a className="ie-message-logo" href="https://www.microsoft.com/en-us/edge">
                        <img src={getCloudinaryUrl("/themes/vanaways/img/logos/browsers/edge.png")} alt="Download Edge" />
                        <span>Edge</span>
                    </a>
                </div>
            </div>
        </div>
    )
}
