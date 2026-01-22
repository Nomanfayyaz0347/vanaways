import { Guide } from "../../guidesData";
import { GuideHeader } from "../../GuideHeader";
import { ContactSectionBlock } from "../../blocks/ContactSectionBlock";
import Image from "next/image";
import { getCloudinaryUrl } from '@/lib/cloudinary';

interface Props {
    guide: Guide;
}

export const BespokeBuildsPage = ({ guide }: Props) => {
    return (
        <div id="page">
            <div className="body">
                <GuideHeader guide={guide} />

                <div className="flexible-content about-page" id="main">
                    <div className="ctr-double">
                        <div className="flexible-content-inner">
                            {/* Order 1: Center Text */}
                            <section className="block-single-text align-center ctr-triple spacing-medium " style={{ order: 1, marginBottom: '8rem', textAlign: 'center' }}>
                                <div className="text">
                                    <h2>Are you looking for a chassis to create a custom Luton?</h2>
                                    <p>Maybe you’re a fleet manager who needs some bespoke built refrigerated vehicles? Or perhaps you’re a builder who needs a roller shutter to keep your equipment safe and secure.</p>
                                    <p>Here at Vanaways we can cater for all types of bespoke builds to suit your business needs. Our industry connections enable us to source and create individual conversions required by our customers.</p>
                                    <p>Browse the below guide to the most common types of conversions to help you create the van your business needs!</p>
                                </div>
                            </section>

                            {/* Order 2: Left Text */}
                            <section className="block-single-text align-left spacing-medium" style={{ order: 2 }}>
                                <div className="text">
                                    <h2>What is a converted LCV?</h2>
                                    <p>LCVs are vehicles that are generally used for the carriage of goods of up to 3.5 tonnes. Converted LCVs are becoming more popular due to their individuality and versatility in design. Depending on the build, they can be crafted to suit all industries making them an essential component in your businesses operational efficiency. Most converted LCV’s are built onto either a single or double chassis and are built to order, however some manufacturers will have a small supply of converted LCV’s to certain sizes and specifications.</p>
                                    <p>Depending on your business needs, there are endless conversion options to suit your exacting needs. Investing in a converted van or van fleet creates new opportunities for your business, subsequently unlocking new potential for success. The most recognised conversions you will see on the roads are:</p>
                                    <ul>
                                        <li>Luton Vans.</li>
                                        <li>Low Loaders.</li>
                                        <li>Curtain Siders.</li>
                                        <li>Tippers &amp; Dropsides.</li>
                                    </ul>
                                    <p>Alongside the structural build of the van, there are further additional extras that can be fitted to each vehicle for maximum personalisation, such as:</p>
                                    <ul>
                                        <li>Refrigeration units.</li>
                                        <li>Toolpods.</li>
                                        <li>Cages for tippers.</li>
                                        <li>Tail Lifts.</li>
                                    </ul>
                                    <p>Read more below about the most common conversions and how we can assist you in the procurement of your bespoke LCV!</p>
                                </div>
                            </section>

                            {/* Order 3: Images Grid */}
                            <section className="block-columns-puff spacing-medium" style={{ order: 3, margin: '40px 0px' }}>
                                <div className="image image-grid image-grid--four-column">
                                    <div className="image-wrapper">
                                        <div className="image-aspect-ratio-placeholder" style={{ paddingBottom: '76.25%' }}>
                                            <Image
                                                src={getCloudinaryUrl("/uploads/Tippers-image(1440x1098-crop).png")}
                                                alt="Tippers"
                                                fill
                                                sizes="(max-width: 768px) 100vw, 33vw"
                                                className="image-fit"
                                            />
                                        </div>
                                    </div>
                                    <div className="image-wrapper">
                                        <div className="image-aspect-ratio-placeholder" style={{ paddingBottom: '76.25%' }}>
                                            <Image
                                                src={getCloudinaryUrl("/uploads/Low Loader Vans-image(1440x1098-crop).png")}
                                                alt="Low Loader Vans"
                                                fill
                                                sizes="(max-width: 768px) 100vw, 33vw"
                                                className="image-fit"
                                            />
                                        </div>
                                    </div>
                                    <div className="image-wrapper">
                                        <div className="image-aspect-ratio-placeholder" style={{ paddingBottom: '76.25%' }}>
                                            <Image
                                                src={getCloudinaryUrl("/uploads/Curtainside Vans-image(1440x1098-crop).png")}
                                                alt="Curtainside Vans"
                                                fill
                                                sizes="(max-width: 768px) 100vw, 33vw"
                                                className="image-fit"
                                            />
                                        </div>
                                    </div>
                                    <div className="image-wrapper">
                                        <div className="image-aspect-ratio-placeholder" style={{ paddingBottom: '76.25%' }}>
                                            <Image
                                                src={getCloudinaryUrl("/uploads/Luton Vans-image(1440x1098-crop).png")}
                                                alt="Luton Vans"
                                                fill
                                                sizes="(max-width: 768px) 100vw, 33vw"
                                                className="image-fit"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </section>


                        </div>
                    </div>
                    {/* Order 4: Contact Section (Implied) */}
                    <div className="guides-Form" style={{ order: 4 }}>
                        <div className="guides-Form-main">
                            <ContactSectionBlock />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
