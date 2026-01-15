export const partnerLogos = [
    { src: "/themes/vanaways/img/logos/partners/bvrla-logo.png", alt: "Bvrla" },
    { src: "/themes/vanaways/img/logos/partners/leaseplan.png", alt: "Leaseplan" },
    { src: "/themes/vanaways/img/logos/partners/BNP_Paribas.png", alt: "BNP Paribas" },
    { src: "/themes/vanaways/img/logos/partners/motonovo.png", alt: "MotoNovo" },
    { src: "/themes/vanaways/img/logos/partners/Mobilize.png", alt: "Mobilize Financial Services" },
    { src: "/themes/vanaways/img/logos/partners/LexAutolease.jpg", alt: "Lex" },
    { src: "/themes/vanaways/img/logos/partners/ALD-Automotive.jpg", alt: "ALD Automotive" },
    { src: "/themes/vanaways/img/logos/partners/close-brothers-asset.jpg", alt: "Close Brothers Asset Finance" }
];

export const PartnerLogos = () => {
    return (
        <section className="partner-logos ctr-double">
            <div className="full-width-container">
                <ul className="layout">
                    {partnerLogos.map((partner, index) => (
                        <li key={index}><img loading="lazy" src={partner.src} alt={partner.alt} /></li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
