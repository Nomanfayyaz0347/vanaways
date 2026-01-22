import { Guide } from "../../guidesData";
import { GuideHeader } from "../../GuideHeader";
import { ContactSectionBlock } from "../../blocks/ContactSectionBlock";
import { ColumnsPuffBlock } from "../../blocks/ColumnsPuffBlock";
import Image from "next/image";
import Link from "next/link";
import { getCloudinaryUrl } from '@/lib/cloudinary';

interface Props {
    guide: Guide;
}

export const BuyingGuidePage = ({ guide }: Props) => {
    const carouselItems = [
        { image: getCloudinaryUrl('/uploads/New-VS-Used-7-image().png'), imageWidth: 960, imageHeight: 732 },
        { image: getCloudinaryUrl('/uploads/New-VS-Used-10-image().png'), imageWidth: 960, imageHeight: 732 },
        { image: getCloudinaryUrl('/uploads/New-VS-Used-8-image().png'), imageWidth: 960, imageHeight: 732 },
        { image: getCloudinaryUrl('/uploads/New-VS-Used-11-image().png'), imageWidth: 960, imageHeight: 732 }
    ];

    return (
        <div id="page">
            <div className="body">
                <GuideHeader guide={guide} />

                <div className="flexible-content about-page" id="main">
                    <div className="ctr-double">
                        <div className="flexible-content-inner">

                            {/* Order 1: Choosing the right van */}
                            <section className="block-single-text align-center ctr-triple spacing-medium" style={{ order: 1, marginBottom: '8rem', textAlign: 'center' }}>
                                <div className="text">
                                    <h2>Choosing the right van for you</h2>
                                    <p>At Vanaways, we understand the challenges faced when navigating the path to finding your perfect van. With an array of makes, models, sizes, and specifications available, the process can be both complex and overwhelming. That’s where we step in; these pages will serve as a comprehensive guide, providing you with invaluable insights, based on industry expert advice, and all the necessary information to simplify your buying journey.</p>
                                    <p>Experience the Vanaways advantage where ‘new vans, hassle-free’ isn’t just a slogan; it’s our commitment to you. Our mission is simple: to transform the daunting task of purchasing a new van into a hassle-free, one-stop experience. We pride ourselves on being more than just a standard LCV supplier; we’re your trusted partner in making the right investment for your commercial vehicle needs.</p>
                                    <p>Whether you’re a small business owner seeking a single reliable van or a fleet manager looking to upgrade your fleet, our extensive range of new commercial vehicles caters to diverse requirements.</p>
                                    <p>Get in touch and browse our buying guide below to consider all you need to know before purchasing a new van and to work out which van is best for your business.</p>
                                </div>
                            </section>

                            {/* Order 2: Carousel */}
                            <div className="topbottom" style={{ order: 2, width: '100%' }}>
                                <ColumnsPuffBlock block={{
                                    type: 'columns-puff',
                                    variant: 'image-carousel',
                                    spacing: 'medium',
                                    items: carouselItems
                                }} />
                            </div>

                            {/* Order 3: New Vs Used */}
                            <section className="topbottom block-accent-text block-accent-text--two-column align-left spacing-medium" style={{ order: 3 }}>
                                <div className="text theme-red">
                                    <h2>New Vs Used: Pre Registered Vehicles Explained&nbsp;</h2>
                                    <p>There is often a lot of confusion surrounding pre-registered vehicles regarding the depreciation value, ownership, wear &amp; tear, and mileage accumulation. To put it into simple terms, pre-registered vans are brand new vans with one registered owner on the V5 document (usually the dealer).</p>
                                    <p>Dealers may register these vehicles due to contractual or fulfilment purposes with their manufacturer terms, which means the immediate ‘depreciation’ value of the van is taken on at dealer level, and in turn offering it’s end user a significant financial saving.</p>
                                    <p>These types of vans are generally more affordable than brand new vans making them an ideal choice for consumers shopping on a budget. Pre-registered vans are typically less than six months old, accumulating a small amount of mileage from delivery to the dealership.</p>
                                    <p>Despite the additional ownership on the V5 document which would normally suggest some wear and tear has occurred to the vehicle, you won’t have to compromise on cosmetic quality, mechanical defects, or functionality features.</p>
                                    <p>Choosing this route to vehicle ownership instead of purchasing directly from the van’s manufacturer will allow you to drive what is effectively a brand-new model – without paying full price!</p>
                                    <p>Overall, pre-registered vehicles are a great option for consumers who are looking for a brand-new van at a discounted price; usually between 5-25%. Most pre-registered vehicles are readily available, eliminating long delivery timescales helping you to get on the road in no time!</p>
                                </div>
                                <div className="text theme-dark-blue">
                                    <h2>Things To Mention&nbsp;</h2>
                                    <p>Whilst the cost savings of a pre-registered vehicle are an attractive prospect, there are some key points to take into consideration before purchasing this type of vehicle:</p>
                                    <p><strong>Registered Keepers</strong> – As mentioned, pre-registered vans are technically ‘second-hand’ vehicles due to the initial registration on the logbook. So naturally, when it comes to selling the vehicle or part-exchanging it against a new purchase the trade-in-value will have depreciated slightly in comparison to a brand-new van due to the additional ownership.</p>
                                    <p><strong>Additional Extras</strong> – Pre-registered vehicles come ‘as seen’ which means there can’t be any modifications made or factory-fitted extras at the time of purchase. However, Vanaways can easily coordinate the retrofitted of parts, extras, and conversions post-delivery of the van, thanks to our industry connections and UK network.</p>
                                    <p><strong>Warranty &amp; Breakdown Cover</strong> – Another point to consider is the reduced warranty on the vehicle. Warranty and breakdown cover is triggered upon registration of the vehicle; therefore, you will only benefit from the remaining balance of the warranty term from the point it was registered at the dealership.</p>
                                    <p><strong>Insurance</strong> – It won’t cost you anymore to insure a pre-registered vehicle, however as you won’t be the first owner of the vehicle you aren’t eligible for ‘new for old’ cover which price protects brand new vehicles offering a like-for-like replacement if it is written off within the first year. GAP insurance is a good alternative to consider as is protects the difference between the original value and the current market value of the vehicle.</p>
                                </div>
                            </section>

                            {/* Order 4: Fuel Vs Electric */}
                            <section className="topbottom block-accent-text block-accent-text--one-column align-left spacing-medium" style={{ order: 4 }}>
                                <div className="text theme-light-blue">
                                    <h2 style={{ textAlign: 'center' }}><span style={{ color: '#ffffff' }}>Fuel Vs Electric</span></h2>
                                    <h3 style={{ textAlign: 'center' }}><span style={{ color: '#ffffff' }}>With the importation and new sale ban on diesel and petrol vans coming into effect in 2035 alongside further clean air zones being rolled out across the UK more consumers are looking to switch to electric vehicles and more manufacturers are diversifying their EV range.</span></h3>
                                    <p style={{ textAlign: 'center' }}><span style={{ color: '#ffffff' }}>This follows the government movement to work within the decision made by the European Commission to help achieve their climate commitments. The change was due to come into effect in 2030, however the UK government have pushed this back to 2035 to allow for the implementation of further funding schemes and infrastructure improvement.</span></p>
                                    <p style={{ textAlign: 'center' }}><span style={{ color: '#ffffff' }}>The choice between diesel and electric vans has become a critical decision for commercial van fleet managers. Both options offer unique advantages and challenges, making it important to weigh the factors that impact leasing vans for business.</span></p>
                                    <p style={{ textAlign: 'center' }}><span style={{ color: '#ffffff' }}>But are these newer technologies the right choice for everyone? Here we will outline the advantages and pitfalls of electric and fuel-powered vehicles to help you make an informed decision when it comes to purchasing your new van.</span></p>
                                </div>
                            </section>

                            {/* Order 99: Panel Vans */}
                            <section className="topbottom block-single-text align-left spacing-medium" style={{ order: 99 }}>
                                <div className="text">
                                    <h2>Panel Vans</h2>
                                    <p>Panel vans are the most common type of van you will encounter on the roads due to their versatility, adaptability, and extended capabilities to serve multiple professions and small businesses.&nbsp; Most manufacturers construct different types and sizes of panel vans to cater to your business needs and desired functionality. These vans are designed ‘windowless’ excluding the windscreen and passenger/driver side windows, to allow for an enclosed loading area and large sliding door; providing ultimate privacy for the storing of goods and materials.</p>
                                    <p>Moreover, these vans boast maximum fuel efficiency, reducing operational costs for professionals who frequently commute between job sites. They are easily adaptable, allowing for trade-specific customisation, such as shelves, racks, or compartments tailored to their specific needs; optimising organisation and accessibility of tools and materials.</p>
                                    <p>Furthermore, the security features of these vans make them an attractive choice for trades that involve transporting valuable equipment. Many models offer enhanced security systems, ensuring peace of mind for tradespeople leaving their tools unattended.</p>
                                    <p>Different variations of Panel Vans</p>
                                    <p>Most panel vans are categorised into small, medium, and long wheelbases. The relative length of vans is indicated using ‘L’ codes; for example, L1 (short), L2 (medium), L3 (long) and L4 (extra-long). A similar rule is applied for the height of the van; H1 (regular roof), H2 (high roof) and H3 (super-high roof). However, the exacting height/length of a van will depend on the manufacturing body.</p>
                                    <p>See the below examples of SWB, MWB and LWB panel vans:</p>
                                </div>
                            </section>

                            {/* Order 99: Payload & Towing Capacity - Image Left */}
                            <section className="block-columns-puff spacing-medium" style={{ order: 99 }}>
                                <div className="column image-left">
                                    <div className="image">
                                        <picture style={{ maxHeight: 'unset' }}>
                                            <img
                                                srcSet={`${getCloudinaryUrl("/uploads/Citroen Dispatch NP-image(960x732-crop).png")} 1x, ${getCloudinaryUrl("/uploads/Citroen Dispatch NP-image(1920x1464-crop).png")} 2x`}
                                                src={getCloudinaryUrl("/uploads/Citroen Dispatch NP-image(960x732-crop).png")}
                                                loading="lazy"
                                                width="960"
                                                height="732"
                                                alt="Payload & Towing Capacity"
                                            />
                                        </picture>
                                    </div>
                                    <div className="text">
                                        <h2>Payload &amp; Towing Capacity</h2>
                                        <p>To determine your vehicle’s maximum payload, you first need to know the gross vehicle weight rating (GVWR). The GVWR is your car’s maximum total weight, including cargo and passengers. It is important to establish your van’s GVW (gross vehicle weight) to avoid any long-lasting damage to the vehicle and to ensure it satisfies the legal requirement for payload limits.</p>
                                        <p>In order to work out your vehicles payload capacity, you will need to subtract the kerbweight of the vehicle from the GVW; the kerbweight refers to how much weight the vehicle can handle when its’s empty. The remaining figure is the weight amount your vehicle can legally carry.</p>
                                        <p>Overloaded vehicles oppose a serious hazard to the safety of drivers on the road due to braking times and handling ability. You may be pulled over and fined if caught on the road driving an overweight vehicle. The DVSA outlines state the following fines are in place for vehicle overloading offences:</p>
                                        <ul>
                                            <li>5-9% overloaded – £100</li>
                                            <li>10-14% overloaded – £200</li>
                                            <li>15% and above overloaded – £300</li>
                                        </ul>
                                        <p>Lets have a look at some basic examples of payload capacities for some of the most popular vans, please note that depending on the exact model and spec payloads may vary.</p>
                                        <p><Link className="button" href="/contact-us">Get in Touch</Link></p>
                                    </div>
                                </div>
                            </section>


                            {/* Order 99: Range & Charging */}
                            <section className="topbottom block-accent-text block-accent-text--one-column align-left spacing-medium" style={{ order: 99 }}>
                                <div className="text theme-dark-blue">
                                    <h2>Range &amp; Charging</h2>
                                    <p>The most common concerns with electric vehicles is their range capabilities and accessibility to charging points when on the road.&nbsp; One of the significant advantages of driving a diesel van is the extended range they offer compared to electric vans.</p>
                                    <p>Diesel fuel has a higher energy density, allowing diesel vans to travel longer distances on a single tank. This attribute proves advantageous for businesses that frequently undertake long-haul journeys or operate in regions where charging infrastructure is limited. The ability to cover more miles without needing to refuel can enhance productivity and flexibility for your business operations.</p>
                                    <p>Due to the increase in popularity of electric vehicles, the technology of batteries has subsequently improved significantly. Most electric vans can achieve 150-200 miles on average and can be fully charged to get back on the road in 40 minutes. The reliability of these vans are sustained via enhanced safety integration features, intelligent energy management systems, and improved powertrain efficiency.</p>
                                    <p>Access to a reliable and widespread charging network is crucial for electric van fleets. Fleet managers need to consider the availability and accessibility of charging stations, both at their operational base and along their routes, to avoid unnecessary downtime and delays.</p>
                                    <p>With the surge in consumer interest and the increase in EV market sales electric vans are becoming a more attractive investment,</p>
                                    <h3>Check out Zapmap’s Electric charging stations map to see what’s available in your area:</h3>
                                    <p><a href="https://www.zap-map.com/live/">https://www.zap-map.com/live/</a></p>
                                    <h2>Performance &amp; Driving Experience</h2>
                                    <p>Diesel engines are renowned for their high torque output, making them ideal for heavy-duty tasks. The robust power of a diesel van allows you to confidently transport substantial loads and tow trailers without sacrificing performance. Whether you’re delivering goods, hauling equipment, or operating in industries that require frequent heavy lifting, a diesel van provides the necessary muscle to get the job done efficiently.</p>
                                    <p>Unlike diesel engines, electric motors create maximum torque from standstill resulting in increased acceleration, making them an ideal choice of vehicle to keep up with urban traffic and city driving. Regenerative braking facilitates the charging of an EV whilst on the move, for maximum efficiency it is best to reduce the amount of regenerative braking whilst on a motorway or dual carriageway.</p>
                                    <p>Electric vans benefit from an almost silent engine when running, opposed to their diesel counterparts. The offer smooth handling and high maneuverability</p>
                                </div>
                            </section>

                            {/* Order 99: Wheelbase Vans 3 Cois */}
                            <section className="topbottom block-accent-text block-accent-text--three-column align-left spacing-medium" style={{ order: 99 }}>
                                <div className="text theme-red">
                                    <h2>Small Wheelbase Vans</h2>
                                    <ul>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/peugeot/partner">Peugeot Partner</a></span></li>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/renault/kangoo">Renault Kangoo</a></span></li>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/volkswagen/caddy">VW Caddy</a></span></li>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/ford/transit-connect">Ford Transit Connect</a> / <a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/ford/transit-courier">Ford Transit Courier</a></span></li>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/citroen/berlingo">Citroen Berlingo</a></span></li>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/FIAT/DOBLO">Fiat Doblo</a> / <a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/fiat/fiorino/">Fiat Fiorino</a></span></li>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/toyota/proace-city">Toyota Proace City</a></span></li>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/vauxhall/combo-cargo">Vauxhall Combo</a></span></li>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/mercedes-benz/citan">Mercedes Citan</a></span></li>
                                    </ul>
                                    <p>Typical Load Space Dimensions:</p>
                                    <ul>
                                        <li>Length: 1.7 metres</li>
                                        <li>Width: 1.5 metres</li>
                                        <li>Height: 1.2 metres</li>
                                    </ul>
                                </div>
                                <div className="text theme-dark-blue">
                                    <h2>Medium Wheelbase Vans</h2>
                                    <ul>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/peugeot/expert">Peugeot Expert</a></span></li>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/renault/trafic">Renault Trafic</a></span></li>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/volkswagen/transporter">VW Transporter</a></span></li>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/ford/transit-custom">Ford Transit Custom</a></span></li>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/citroen/dispatch">Citroen Dispatch</a></span></li>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/fiat/scudo">Fiat Scudo</a></span></li>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/toyota/proace">Toyota Proace</a></span></li>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/vauxhall/vivaro">Vauxhall Vivaro</a></span></li>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/mercedes-benz/vito">Mercedes Vito (L2)</a></span></li>
                                    </ul>
                                    <p>Typical Load Space Dimensions:</p>
                                    <ul>
                                        <li>Length: 2.4 metres</li>
                                        <li>Width: 1.7 metres</li>
                                        <li>Height: 1.4 metres</li>
                                        <li>Payload: 750kg to 1600kg</li>
                                    </ul>
                                </div>
                                <div className="text theme-dark-blue">
                                    <h2>Long Wheelbase Vans</h2>
                                    <ul>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/peugeot/boxer">Peugeot Boxer</a></span></li>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/renault/master">Renault Master</a></span></li>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/volkswagen/crafter">VW Crafter</a></span></li>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/ford/transit">Ford Transit</a> / Ford Transit Custom (L3)</span></li>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/citroen/relay">Citroen Relay</a></span></li>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/fiat/ducato">Fiat Ducato</a></span></li>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/Toyota/proace-max">Toyota Proace Max</a></span></li>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/vauxhall/movano">Vauxhall Movano</a></span></li>
                                        <li><span style={{ color: '#ffffff' }}><a style={{ color: '#ffffff' }} href="https://vanaways.cms.automotus.uk/vans/mercedes-benz/sprinter">Mercedes Sprinter</a></span></li>
                                    </ul>
                                    <p>Typical Load Space Dimensions:</p>
                                    <ul>
                                        <li>Length: 3.2-4.2 metres</li>
                                        <li>Width: 1.7 metres</li>
                                        <li>Height: 1.8-2.2 metres</li>
                                        <li>Payload: 1000kg to 1600kg</li>
                                    </ul>
                                </div>
                            </section>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};
