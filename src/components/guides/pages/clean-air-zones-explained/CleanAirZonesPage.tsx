import { Guide } from "../../guidesData";
import { GuideHeader } from "../../GuideHeader";
import { ContactSectionBlock } from "../../blocks/ContactSectionBlock";
import Image from "next/image";
import { ColumnsPuffBlock } from "../../blocks/ColumnsPuffBlock";
import { getCloudinaryUrl } from '@/lib/cloudinary';

interface Props {
    guide: Guide;
}

export const CleanAirZonesPage = ({ guide }: Props) => {
    // Manually define the carousel items since we are reconstructing the page
    const carouselItems = [
        { image: getCloudinaryUrl('/uploads/Slide-2-image().jpg'), imageWidth: 1440, imageHeight: 1098 },
        { image: getCloudinaryUrl('/uploads/Slide-3-image().jpg'), imageWidth: 1440, imageHeight: 1098 },
        { image: getCloudinaryUrl('/uploads/Slide-1-image().jpg'), imageWidth: 1440, imageHeight: 1098 },
        { image: getCloudinaryUrl('/uploads/Slide-4-image().jpg'), imageWidth: 1440, imageHeight: 1098 },
        { image: getCloudinaryUrl('/uploads/Slide-5-image().jpg'), imageWidth: 1440, imageHeight: 1098 }
    ];

    return (
        <div id="page">
            <div className="body">
                <GuideHeader guide={guide} />

                <div className="flexible-content about-page" id="main">
                    <div className="ctr-double">
                        <div className="flexible-content-inner">

                            {/* Accent Text: Red Title */}
                            <section className="block-accent-text block-accent-text--one-column align-left spacing-short" style={{ order: '1' }}>
                                <div className="text theme-red">
                                    <div className="band ">
                                        <div className="row">
                                            <div className="medium-12 large-12 columns">
                                                <div className="row ">
                                                    <div className="small-12 medium-12 large-12 columns ">
                                                        <h1 style={{ textAlign: 'center' }}>Beat the charge! Check your van is Clean Air Zone Friendly</h1>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Accent Text: Light Blue - Live Zones */}
                            <section className="topbottom block-accent-text block-accent-text--two-column align-left spacing-short">
                                <div className="text theme-light-blue">
                                    <h2>Where are the live Clean Air Zones in the UK?</h2>
                                    <ul>
                                        <li>Bristol (Since November 2022)</li>
                                        <li>Bath (Since March 2021)</li>
                                        <li>Newcastle &amp; Gateshead (Launched in January 2023)</li>
                                        <li>Sheffield (Launched in February 2023)</li>
                                        <li>Portsmouth (Since November 2021)</li>
                                        <li>Birmingham (Since June 2021)</li>
                                        <li>Bradford (Since September 2022)</li>
                                    </ul>
                                </div>
                                <div className="text theme-dark-blue">
                                    <h2>Areas considering clean air zones:</h2>
                                    <ul style={{ listStyleType: 'disc' }}>
                                        <li>Southampton (Non-charging CAZ in place since 2017)</li>
                                        <li>York (Non-charging CAZ, in place since 2020)</li>
                                        <li>Greater Manchester (under review)</li>
                                        <li>Cambridge</li>
                                        <li>Sefton</li>
                                        <li>Warrington</li>
                                    </ul>
                                    <p>&nbsp;</p>
                                </div>
                            </section>

                            {/* Accent Text: Dark Blue - Potential Zones */}
                            <section className="block-accent-text theme-dark-blue layout-one-column spacing-short">

                            </section>

                            {/* Costs on entry */}
                            <section className="block-single-text align-left spacing-short">
                                <div className="text">
                                    <h2>Costs on entry and classification</h2>
                                    <p>Different localities will have set vehicle emission criteria depending on their government commitment to reducing the cities overall pollution contribution. Coupled with this, there are 4 types of CAZ classifications:</p>
                                    <p><strong>Class A</strong>&nbsp;&ndash; Buses, coaches, taxis, private hire vehicles.</p>
                                    <p><strong>Class B</strong>&nbsp;&ndash; Buses, coaches, taxis, private hire vehicles, heavy goods vehicles.</p>
                                    <p><strong>Class C</strong>&nbsp;&ndash; Buses, coaches, taxis, private hire vehicles, heavy goods vehicles, vans, minibuses.</p>
                                    <p><strong>Class D</strong>&nbsp;&ndash; Buses, coaches, taxis, private hire vehicles, heavy goods vehicles, vans, minibuses, cars, the local authority has the option to include motorcycles.</p>
                                </div>
                            </section>

                            {/* Full Width Image: Pricing */}
                            <section className="topbottom block-columns-puff spacing-short">
                                <div className="image image-grid image-grid--one-column">
                                    <div className="image-wrapper">
                                        <Image
                                            src={getCloudinaryUrl("/uploads/Clean20Air20Zone20Pricing-image.png")}
                                            alt="Clean Air Zone Pricing"
                                            width={1000}
                                            height={763}
                                            style={{ width: '100%', height: 'auto' }}
                                            sizes="100vw"
                                        />
                                    </div>
                                </div>
                            </section>

                            {/* Euro Emissions */}
                            <section className="block-single-text align-left spacing-short">
                                <div className="text">
                                    <h2><strong>Euro Emissions Classifications and what they mean</strong></h2>
                                    <p>Evaluating what euro classifications mean and whether your vehicle is affected under these newly implemented CAZ schemes can be tricky to navigate. Fortunately, at Vanaways we only sell brand new euro 6 emission compliant vans. Meaning that for most of the active zones you won&rsquo;t have to pay any charges when driving through them.</p>
                                    <p>See the below classification key to help you identify which euro emission standards your vehicle falls under:</p>
                                    <ul>
                                        <li>Euro 1 &ndash; Vehicles registered from 31<sup>st</sup>&nbsp;December 1992</li>
                                        <li>Euro 2 &ndash; Vehicles registered from 1<sup>st</sup>&nbsp;January 1997</li>
                                        <li>Euro 3 &ndash; Vehicles registered from 1<sup>st</sup>&nbsp;January 2001</li>
                                        <li>Euro 4 &ndash; Vehicles registered from 1<sup>st</sup>&nbsp;January 2006</li>
                                        <li>Euro 5 &ndash; Vehicles registered from 1<sup>st</sup>&nbsp;January 2011</li>
                                        <li>Euro 6 &ndash; Vehicles registered from 1<sup>st</sup>&nbsp;January 2015</li>
                                    </ul>
                                </div>
                            </section>

                            {/* Vehicle Exemptions */}
                            <section className="block-single-text align-left spacing-short">
                                <div className="text">
                                    <div className="row">
                                        <div className="small-12 medium-12 large-12 columns">
                                            <h2><strong>Clean air zone vehicle exemptions</strong></h2>
                                            <p>Most clean air zone locations will have similar compliance values in place across different euro emission standards. As a rule of thumb, the below vehicles are exempt from the daily charges.</p>
                                            <ul>
                                                <li>Euro 4, 5 and 6 petrol vehicles, roughly 2006 upwards</li>
                                                <li>Euro 6 diesel vehicles, roughly end of 2015 onwards.</li>
                                                <li>Fully electric and hydrogen fuel cell vehicles.</li>
                                                <li>Modified or retrofitted vehicles registered with the Energy Saving Trust&rsquo;s Clean Vehicle Retrofit Accreditation Scheme (CVRAS).</li>
                                                <li>Motorbikes.</li>
                                            </ul>
                                            <p>Certain localities may have their own emission standards in place depending on specific vehicle types and harmful gas limits. The best way to see if your vehicle is compliant across the different active Clean Air Zones is via the government&nbsp;<a href="https://www.gov.uk/clean-air-zones" target="_blank" rel="noopener">check your vehicle tool</a>.</p>
                                            <p>&nbsp;</p>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="small-12 medium-12 large-12 columns">
                                            <h2><strong>Examples of Exempt Vehicles</strong></h2>
                                            <p>All of the vans we sell are euro 6 emission compliant, EV&rsquo;s and CAZ friendly, see the below examples of some of the exempt vans we sell!</p>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Exempt Vans Grid */}
                            <section className="topbottom block-columns-puff spacing-short">
                                <div className="image image-grid image-grid--four-column">
                                    <div className="image-wrapper">
                                        <Image
                                            src={getCloudinaryUrl("/uploads/CAZ - Exempt Vans-High-Quality-image().jpg")}
                                            alt="Exempt Van"
                                            width={600}
                                            height={400}
                                            style={{ width: '100%', height: 'auto' }}
                                            sizes="(max-width: 768px) 100vw, 25vw"
                                        />
                                    </div>
                                    <div className="image-wrapper">
                                        <Image
                                            src={getCloudinaryUrl("/uploads/CAZ - Exempt Vans copy copy-High-Quality-image().jpg")}
                                            alt="Exempt Van"
                                            width={600}
                                            height={400}
                                            style={{ width: '100%', height: 'auto' }}
                                            sizes="(max-width: 768px) 100vw, 25vw"
                                        />
                                    </div>
                                    <div className="image-wrapper">
                                        <Image
                                            src={getCloudinaryUrl("/uploads/CAZ - Exempt Vans copy-High-Quality-image().jpg")}
                                            alt="Exempt Van"
                                            width={600}
                                            height={400}
                                            style={{ width: '100%', height: 'auto' }}
                                            sizes="(max-width: 768px) 100vw, 25vw"
                                        />
                                    </div>
                                    <div className="image-wrapper">
                                        <Image
                                            src={getCloudinaryUrl("/uploads/CAZ - Exempt Vans copy copy copy-High-Quality-image().jpg")}
                                            alt="Exempt Van"
                                            width={600}
                                            height={400}
                                            style={{ width: '100%', height: 'auto' }}
                                            sizes="(max-width: 768px) 100vw, 25vw"
                                        />
                                    </div>
                                </div>
                            </section>

                            {/* Government Funding */}
                            <section className=" block-single-text align-left spacing-short">
                                <div className="text">
                                    <h2><strong>Government Funding</strong></h2>
                                    <p>Due to the government commitment to improving air quality in major cities, there is various support available to both individuals and business owners affected by the clean air zone schemes. The&nbsp;<a href="https://www.gov.uk/government/organisations/office-for-zero-emission-vehicles" target="_blank" rel="noopener">Office for Zero Emission Vehicles</a>&nbsp;are a governmental team working to support the take-up of zero emission vehicles and funding to improve the UK charge point infrastructure.</p>
                                    <p>Most of the participating local authorities will be partnered with the&nbsp;<a href="https://www.cleanairfund.org/" target="_blank" rel="noopener">Clean Air Fund</a>&nbsp;who are offering discounts towards sustainable travel alternatives and vehicle upgrades.</p>
                                    <p>If your van is not compliant, you may be eligible to get up to &pound;4500 in government funding to upgrade/replace your vehicle. Alongside this, you may be eligible for an exemption; primarily aimed at those who have wheelchair accessible taxis or business owners/residents whose vehicles are registered within the clean air zone (private car, taxi, vans).</p>
                                </div>
                            </section>

                            {/* Accent Text: Red - Funding Info */}
                            <section className="topbottom block-accent-text theme-red layout-one-column spacing-short">
                                <div className="text theme-red">
                                    <p>In Bristol there is financial assistance available for SMEs and self-employed businesses that meet at least two of the following criteria:</p>
                                    <ul>
                                        <li>the annual turnover must be no more than &pound;36 million.</li>
                                        <li>the balance sheet total must be no more than &pound;18 million.</li>
                                        <li>the average number of employees must be no more than 250.</li>
                                    </ul>
                                    <p>All SMEs that meet this threshold of criteria will be prioritised for these business grants in the first round of funding. Support may be extended to businesses and organisations outside of the zone subject to the level of interest received by Bristol council.</p>
                                    <p>Both Bath and Portsmouth have closed applications for funding. However, Bristol, Birmingham, Bradford, Sheffield, and Newcastle &amp; Gateshead are still open for applications.</p>
                                    <p>For more information, click below.</p>
                                </div>
                            </section>

                            {/* Carousel */}
                            {/* Re-using the ColumnsPuffBlock for carousel functionality as it wraps Glider */}
                            {/* Static Images Grid */}
                            <section className="topbottom block-columns-puff spacing-short">
                                <div className="image image-grid image-grid--three-column">
                                    <div className="image-wrapper">
                                        <Image
                                            src={getCloudinaryUrl("/uploads/Slide-2-image().jpg")}
                                            alt="Clean Air Zone Info"
                                            width={600}
                                            height={450}
                                            style={{ width: '100%', height: 'auto' }}
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                        />
                                    </div>
                                    <div className="image-wrapper">
                                        <Image
                                            src={getCloudinaryUrl("/uploads/Slide-3-image().jpg")}
                                            alt="Clean Air Zone Info"
                                            width={600}
                                            height={450}
                                            style={{ width: '100%', height: 'auto' }}
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                        />
                                    </div>
                                    <div className="image-wrapper">
                                        <Image
                                            src={getCloudinaryUrl("/uploads/Slide-1-image().jpg")}
                                            alt="Clean Air Zone Info"
                                            width={600}
                                            height={450}
                                            style={{ width: '100%', height: 'auto' }}
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                        />
                                    </div>
                                    <div className="image-wrapper">
                                        <Image
                                            src={getCloudinaryUrl("/uploads/Slide-4-image().jpg")}
                                            alt="Clean Air Zone Info"
                                            width={600}
                                            height={450}
                                            style={{ width: '100%', height: 'auto' }}
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                        />
                                    </div>
                                    <div className="image-wrapper">
                                        <Image
                                            src={getCloudinaryUrl("/uploads/Slide-5-image().jpg")}
                                            alt="Clean Air Zone Info"
                                            width={600}
                                            height={450}
                                            style={{ width: '100%', height: 'auto' }}
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                        />
                                    </div>
                                </div>
                            </section>

                            {/* What can Vanaways do for you */}
                            <section className="block-single-text align-left spacing-short">
                                <div className="text">
                                    <h2>What can Vanaways do for you?</h2>
                                    <p>As a company, Vanaways we are committed to improving our environmental sustainability within our organisation and business operations.</p>
                                    <p>We only supply brand new vans which are either euro 6 emission compliant or electric vehicles (EV&rsquo;s), making them clean air zone compatible.</p>
                                    <p>Submit an enquiry online or give us a call on 0117 421 7729 to see how we can help you get into your new van!</p>
                                </div>
                            </section>


                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};
