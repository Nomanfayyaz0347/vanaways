import React from 'react'

const heroData = {
    title: "Contact Us",
    paragraphs: [
        "We're dedicated to providing excellent customer service combined with a hassle free process. No van is too hard for us to find and we have a variety of funders at our disposal to ensure you get the best rate possible for your new van. Whether you're after a specific van or in the exploratory stage, we're here to help."
    ]
}

export const ContactHero = () => {
    return (
        <div className="contact-info-wrapper">
            <h1>{heroData.title}</h1>
            {heroData.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
            ))}
        </div>
    )
}
