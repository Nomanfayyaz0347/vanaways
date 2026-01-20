
import React from 'react'
import Image from 'next/image'

interface VanImagesProps {
    image: string
    name: string
}

export const VanImages: React.FC<VanImagesProps> = ({ image, name }) => {
    return (
        <div className="van-images">
            <div className="main-image">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-auto rounded-lg shadow-lg"
                    style={{ width: '100%', height: 'auto', borderRadius: '8px' }}
                />
            </div>
        </div>
    )
}
