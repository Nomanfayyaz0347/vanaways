import { getCloudinaryUrl } from '@/lib/cloudinary';

export const JoinTeamHeader = () => {
    return (
        <section className="full-header-ctr--alt full-header-overlay full-header-ctr--dark full-header-overlay--extra ctr-double">
            <div className="full-header-intro full-header-intro--alt">
                <h1>Join Our Team in Bristol</h1>
                <h2 className="h3 subheading">Van Sales UK are one of the market leaders in van sales and leasing.</h2>
                <div className="full-header-intro-text">
                    <p>Due to our rapid year‑on‑year growth we are looking for tenacious go‑getters who are motivated to create a successful career. If that sounds like you and you are looking to work in a fast‑paced business in Bristol that rewards success, Vanaways may be right for you! From Sales to Administration to Accounts, we have a variety of van sales jobs in Bristol.</p>
                </div>
                <div className="full-header-intro-quote">
                    <div className="full-header-intro-quote-img">
                        <picture>
                            <img
                                srcSet={`${getCloudinaryUrl("/uploads/Jed-image(112x112-crop).png")} 1x, ${getCloudinaryUrl("/uploads/Jed-image(112x112-crop).png")} 2x`}
                                src={getCloudinaryUrl("/uploads/Jed-image(112x112-crop).png")}
                                alt="Join Our Team in Bristol"
                                loading="lazy"
                                width="56"
                                height="56"
                            />
                        </picture>
                    </div>
                    <div className="full-header-intro-quote-text">
                        <p><strong>Jed Williams - IT Manager</strong></p>
                        <p>"Working at Vanaways means being a part of a passionate team where your ideas are valued and growth is encouraged. Here, everyday is an opportunity to innovate and excel together."</p>
                    </div>
                </div>
            </div>
            <div className="full-header-background full-header-background--alt full-header-background--absolute" id="full-header-background">
                <picture>
                    <img
                        srcSet={`${getCloudinaryUrl("/uploads/join-our-team-image().png")} 1x, ${getCloudinaryUrl("/uploads/join-our-team-image().png")} 2x`}
                        src={getCloudinaryUrl("/uploads/join-our-team-image().png")}
                        alt="Join Our Team in Bristol"
                        loading="lazy"
                        width="810"
                        height="630"
                    />
                </picture>
            </div>
            <div className="header-lines header-road"></div>
        </section>
    );
};
