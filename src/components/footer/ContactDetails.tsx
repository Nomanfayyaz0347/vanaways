const contactConfig = {
    title: "Contact",
    description: "Get in touch via phone, email, or livechat with one of our advisers",
    phone: {
        href: "tel:01174287721",
        label: "0117 428 7721"
    },
    email: {
        href: "mailto:leads@vanaways.co.uk",
        label: "Email Us"
    }
};

export const ContactDetails = () => {
    return (
        <div className="contact-details">
            <h3>{contactConfig.title}</h3>
            <p>{contactConfig.description}</p>
            <div className="contact-buttons">
                <a href={contactConfig.phone.href} target="_blank" className="call">{contactConfig.phone.label}</a>
                <a href={contactConfig.email.href} target="_blank" className="email">{contactConfig.email.label}</a>
            </div>
        </div>
    )
}
