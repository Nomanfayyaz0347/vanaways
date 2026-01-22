import { Guide } from "../../guidesData";
import { GuideHeader } from "../../GuideHeader";
import { ContactSectionBlock } from "../../blocks/ContactSectionBlock";
import Image from "next/image";
import { getCloudinaryUrl } from '@/lib/cloudinary';

interface Props {
    guide: Guide;
}

export const ServiceMaintenancePage = ({ guide }: Props) => {
    return (
        <div id="page">
            <div className="body">
                <GuideHeader guide={guide} />

                <div className="flexible-content about-page" id="main">
                    <div className="ctr-double">
                        <div className="flexible-content-inner">
                            {/* How often should you service your van? */}
                            <section className="block-single-text align-left spacing-short">
                                <div className="text">
                                    <h2><strong>How often should you service your van?</strong></h2>
                                    <p>Most manufacturers recommend that you service your van every 12,000 miles or every 12 months, whichever comes first. However, this can vary depending on the make and model of your vehicle, so it's always best to check your owner's manual.</p>
                                    <p>Regular servicing helps to identify any potential issues before they become major problems, saving you time and money in the long run. It also helps to maintain the resale value of your vehicle.</p>
                                </div>
                            </section>

                            {/* Servicing Electric Vehicles */}
                            <section className="block-single-text align-left spacing-short">
                                <div className="text">
                                    <h2><strong>Servicing Electric Vehicles</strong></h2>
                                    <p>Electric vehicles (EVs) have fewer moving parts than traditional internal combustion engine (ICE) vehicles, which means they generally require less maintenance. However, they still need to be serviced regularly to ensure that the battery, motor, and other components are working correctly.</p>
                                    <p>During an EV service, technicians will check the battery health, charging system, brakes, tyres, and suspension. They will also perform any necessary software updates.</p>
                                </div>
                            </section>

                            {/* Benefits of a Service & Maintenance Plan */}
                            <section className="block-columns-puff spacing-short">
                                <div className="column image-left">
                                    <div style={{ display: 'contents' }}>
                                        <div className="image">
                                            <div className="image-aspect-ratio-placeholder" style={{ paddingBottom: '76.25%' }}>
                                                {/* Updated Image Path based on search results */}
                                                <Image
                                                    src={getCloudinaryUrl("/uploads/Van-Sales-UK-Dont-Wait-Until-Its-Too-Late-The-Benefits-of-a-Maintenance-Package-image(1523x762-crop).jpg")}
                                                    alt="Benefits of a Service & Maintenance Plan"
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, 50vw"
                                                    className="image-fit"
                                                />
                                            </div>
                                        </div>
                                        <div className="text">
                                            <h3>Benefits of a Service & Maintenance Plan</h3>
                                            <div className="text-content">
                                                <p>Taking out a service and maintenance plan can provide you with peace of mind knowing that your vehicle is being looked after by professionals. It also allows you to spread the cost of servicing over a period of time, making it more manageable.</p>
                                                <ul>
                                                    <li><strong>Cost savings:&nbsp;</strong>Plans often offer discounted rates on parts and labour.</li>
                                                    <li><strong>Convenience:&nbsp;</strong>We can arrange for your vehicle to be collected and delivered, minimizing downtime.</li>
                                                    <li><strong>Expertise:&nbsp;</strong>Our technicians are fully trained and experienced in working on all makes and models of vans.</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* The Process */}
                            <section className="block-single-text align-left spacing-short">
                                <div className="text">
                                    <h2>The Process</h2>
                                    <p>Booking a service with Vanaways is easy. Simply give us a call or fill out our online booking form. We will arrange a convenient time for you to bring your vehicle in, or we can collect it from your home or workplace.</p>
                                    <p>We will keep you informed throughout the process and let you know if any additional work is required. Once the service is complete, we will return your vehicle to you, fully valeted and ready to go.</p>
                                </div>
                            </section>

                            <ContactSectionBlock />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
