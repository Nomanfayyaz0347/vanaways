
import React from 'react'

interface VanPriceAsideProps {
    price: number
}

export const VanPriceAside: React.FC<VanPriceAsideProps> = ({ price }) => {
    return (
        <div className="range-page-aside-price range-page-aside-price--top">
            <p>Monthly prices from <span>(+ VAT)</span></p>
            <h2>£{price}</h2>
        </div>
    )
}
