import { Guide } from "../../guidesData";
import { GuideHeader } from "../../GuideHeader";
import { ContactSectionBlock } from "../../blocks/ContactSectionBlock";
import Image from "next/image";

interface Props {
    guide: Guide;
}

export const FairWearTearPage = ({ guide }: Props) => {
    return (
        <div id="page">
            <div className="body">
                <GuideHeader guide={guide} />

                <div className="flexible-content about-page" id="main">
                    <div className="ctr-double">
                        <div className="flexible-content-inner">
                            <section className="block-single-text align-left spacing-medium">
                                <div className="text text-center">
                                    <h2 style={{ textAlign: 'center' }}>What is Fair Wear and Tear?</h2>
                                    <p style={{ textAlign: 'center' }}>Fair wear and tear occurs when normal usage causes deterioration to a vehicle. It is not to be confused with damage, which occurs as a result of a specific event or series of events such as impact, inappropriate stowing of items, harsh-treatment, negligent acts or omissions.</p>
                                    <p style={{ textAlign: 'center' }}><strong><a href="https://www.bvrla.co.uk/guidance/fair-wear-tear.html" target="_blank" rel="noopener">VISIT THE BVRLA WEBSITE FOR MORE INFO</a></strong></p>
                                </div>
                            </section>

                            {/* Full Width Image similar to the one found */}
                            <section className="block-columns-puff spacing-short">
                                <div className="image image-grid image-grid--one-column">
                                    <div className="image-wrapper">
                                        <div className="image-aspect-ratio-placeholder" style={{ paddingBottom: '50%' }}>
                                            <Image
                                                src="/uploads/Van-Wear-And-Tear-And-How-To-Prevent-It-image(1523x762-crop).jpg"
                                                alt="Fair Wear and Tear"
                                                fill
                                                sizes="100vw"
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
