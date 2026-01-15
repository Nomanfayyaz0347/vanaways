export interface SocialLink {
    href: string;
    icon: string;
    iconId: string;
    color?: string;
}

export const socialLinks: SocialLink[] = [
    { href: "https://www.facebook.com/vanaways/", icon: "social-facebook", iconId: "facebook" },
    { href: "https://twitter.com/vanaways/", icon: "social-twitter", iconId: "x" },
    { href: "https://www.linkedin.com/company/vanaways/", icon: "social-linkedin", iconId: "linkedin" },
    { href: "https://www.instagram.com/vanaways/", icon: "social-instagram", iconId: "instagram" },
    { href: "https://www.youtube.com/c/vansalesuk", icon: "social-youtube", iconId: "youtube", color: '#d62b27' }
];

export const SocialLinks = () => {
    return (
        <div className="social-links-wrapper">
            <h3>Follow Us</h3>
            <ul className="social-links layout inline-list">
                {socialLinks.map((link, index) => (
                    <li key={index}>
                        <a href={link.href} target="_blank">
                            <svg className={`icon icon-social icon-${link.icon}`} style={link.color ? { color: link.color, fill: link.color, marginBottom: '2px' } : {}}>
                                <use xlinkHref={`/themes/vanaways/img/social/${link.icon}.svg#${link.iconId}`}></use>
                            </svg>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    )
}
