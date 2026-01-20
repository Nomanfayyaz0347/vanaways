
import React from 'react'
import { VanQuoteForm } from './VanQuoteForm'
import { VanPriceAside } from './VanPriceAside'

interface VanQuoteSidebarProps {
    price: number
}

export const VanQuoteSidebar: React.FC<VanQuoteSidebarProps> = ({ price }) => {
    return (
        <div className="range-page-aside ctr" id="range-aside">
            <div className="range-page-aside-inner">
                <div className="range-page-aside-price">
                    <p>Monthly prices from <span>(+ VAT)</span></p>
                    <h2>£{price}</h2>
                </div>

                <VanQuoteForm />

                <div className="range-page-aside-contact">
                    <a href="tel:0117 205 3535" target="_blank" className="call"><strong>Call Now</strong>0117 205 3535</a>
                </div>
            </div>
        </div>
    )
}
