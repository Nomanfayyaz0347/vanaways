import { Guide } from "../../guidesData";
import { GuideHeader } from "../../GuideHeader";
import { ContactSectionBlock } from "../../blocks/ContactSectionBlock";
import Image from "next/image";

interface Props {
    guide: Guide;
}

export const VanAccessoriesPage = ({ guide }: Props) => {
    return (
        <div id="page">
            <div className="body">
                <GuideHeader guide={guide} />

                <div className="flexible-content about-page" id="main">
                    <div className="ctr-double">
                        <div className="flexible-content-inner">
                            {/* Intro Text */}
                            <section className="block-single-text align-left spacing-short">
                                <div className="text">
                                    <h1 style={{ textAlign: 'left' }}>Van Accessories Through Vanaways</h1>
                                    <p>&nbsp;</p>
                                    <p>New van accessories serve multiple purposes and functions aside from just looking &lsquo;aesthetically pleasing&rsquo;. Having additional accessories fitted to your brand-new van can help to enhance its practicality, security, and functionality.</p>
                                    <p>Aftermarket accessories are a great way to tailor your vehicle to suit your individual needs, however if you require a van to fit a specific purpose then you should consider a van conversion for total flexibility and ease to better suit your business operations.</p>
                                    <p>Due to our widespread network across the UK we can source and supply any van accessories prior or post delivery of the vehicle, leaving you with your desired furnished van hassle-free.</p>
                                    <p>Read the below guide on all things related to van accessories, check out our latest van deals and get in touch to see how we can get you into the van of your dreams!</p>
                                </div>
                            </section>

                            {/* Signwriting and Livery - Image Right */}
                            <section className="block-columns-puff spacing-short">
                                <div className="column image-right">
                                    <div style={{ display: 'contents' }}>
                                        <div className="text">
                                            <h3>Signwriting and Livery</h3>
                                            <div className="text-content">
                                                <p><br />Your commercial vehicle serves not only as a practical tool for your enterprise but also as its public face. It&rsquo;s the means through which customers identify you and distinguish your services while on the move, making it a crucial advertising asset. You aim for your van to not just facilitate tasks but also to embody your business ethos. Signwriting serves as a powerful tool for brand visibility creating the ability to reach a wide audience while on the move; effectively turning every journey into a marketing opportunity.<br /><br />Here at Vanaways we are able to offer signwriting to our customers prior or post delivery of your new vehicle. The most common forms of livery you can have on your vans are:</p>
                                                <ul>
                                                    <li>Full Vehicle Wraps.</li>
                                                    <li>Partial Vehicle Wraps.</li>
                                                    <li>Vinyl Lettering and Decals.</li>
                                                    <li>Magnetic Signs.</li>
                                                    <li>Reflective Livery.</li>
                                                    <li>Chapter 8 Markings.</li>
                                                </ul>
                                                <p>By selecting the appropriate type of livery based on your branding needs, budget, and operational requirements, businesses can effectively leverage their commercial vans as mobile advertising platforms.<br /><br /><strong>Prices start from just &pound;346.92 for a FULL vehicle wrap!</strong></p>
                                            </div>
                                        </div>
                                        <div className="image">
                                            <div className="image-aspect-ratio-placeholder" style={{ paddingBottom: '76.25%' }}>
                                                <Image
                                                    src="/uploads/Vehicle-Accessories-Collages-High-Quality-1-image().jpg"
                                                    alt="Signwriting and Livery"
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, 50vw"
                                                    className="image-fit"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Interior Liners Intro */}
                            <section className="block-single-text align-left spacing-short">
                                <div className="text">
                                    <h2><strong>Interior Liners</strong></h2>
                                    <p>Interior liners are great van accessories as they protect the interior of your new van, avoiding the subsequent damaged accrued via the loading/unloading and transport of goods and materials; whilst increasing cargo stability all together. Most commonly it is divided into 3 sections &ndash; wall, ceiling, and door liner; all provide added protection to the interior of the vehicle, but additionally creates a thermal barrier to mitigate extreme weather conditions and safeguards windows to avoid potential damage during transit.</p>
                                </div>
                            </section>

                            {/* Linings - Image Right */}
                            <section className="block-columns-puff spacing-short">
                                <div className="column image-right">
                                    <div style={{ display: 'contents' }}>
                                        <div className="text">
                                            <h3><strong>Ply lining</strong></h3>
                                            <p>Ply lining is a type of interior lining using a plywood material, that comes in a variety of thickness starting at 5.5mm &ndash; 12mm. Due to its shape and structure installation can be more difficult, however one of its great benefits is that it acts as a great moisture barrier. &nbsp;It is an essential lining for most businesses, as it is the most cost-effective form of van liner on the market.</p>
                                            <h3><strong>Rubber Lining</strong></h3>
                                            <p>Rubber lining is a popular form of van lining amongst tradespeople as it offers anti-slip properties, combined with enhanced durability. One of its advantages is that it&rsquo;s waterproof and an easy-to-clean surface, however once wet it can become slippery which may oppose problems upon loading/unloading goods and materials. The cost of rubber van lining is subject to quality of the material, desired texture, and installation complexity; with this in mind, it can be a more costly option in comparison to other available liners.</p>
                                            <h3><strong>Carpet Lining</strong></h3>
                                            <p>Carpet lining is another form of liner that provides excellent insulation, comfort, noise reduction and additional padding for the transport of fragile goods. Favourably, carpet liner acts as a great shock absorber, however it can be difficult and tedious to clean. Similar to rubber lining, carpeted liner is typically more expensive, and the cost depends on the style/thickness of the carpet, the area of the space, and installation difficulty.</p>
                                        </div>
                                        <div className="image">
                                            <div className="image-aspect-ratio-placeholder" style={{ paddingBottom: '76.25%' }}>
                                                <Image
                                                    src="/uploads/Locks-Collage-High-Quality-image(960x732-crop).jpg"
                                                    alt="Linings"
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, 50vw"
                                                    className="image-fit"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Spray and Poly Lining */}
                            <section className="block-single-text align-left spacing-short">
                                <div className="text">
                                    <h3><strong>Spray-In Liner</strong></h3>
                                    <p>Spray on lining is most commonly seen in pick up vehicles, which generally comes as a standard option upon purchase. The Polyurethane based protective coating makes it non-slip and easy to clean, providing an extra layer of protection to load beds; reducing the risk of corrosion from water and metal components. This PE liner comes in a variety of colour choices giving the owner total control over personalisation.</p>
                                    <h3><strong>Poly Lining&nbsp;</strong></h3>
                                    <p>Poly van lining is a versatile liner due to its durability, increased strength and damp proofing properties making it a popular choice for liner installations across multiple industries. Poly lining is made of Polypropylene, which is a low density, robust thermoplastic which possesses light-weight properties to maximise the payload of your vehicle. Furthermore, Polylining excels when it comes to hygiene as it doesn&rsquo;t absorb or retain bacteria, making it ideal for pharmaceutical transportation, emergency services and health care logistics.</p>
                                </div>
                            </section>

                            {/* Roof Racks Intro */}
                            <section className="block-single-text align-left spacing-short">
                                <div className="text">
                                    <h2>Roof Racks</h2>
                                    <p>Roof racks are versatile van accessories that serve several benefits such as increased internal cargo space, enhanced functionality, additional storage options, and supplementary loading options. There are multiple roof rack options that have been designed with the end user in mind to enhance practicality:</p>
                                </div>
                            </section>

                            {/* Roof Racks Details - Image Right */}
                            <section className="block-columns-puff spacing-short">
                                <div className="column image-right">
                                    <div style={{ display: 'contents' }}>
                                        <div className="text">
                                            <p><strong>Roof Bars</strong>&nbsp;&ndash; This is the &lsquo;standard&rsquo; option for roof racks, individual bars (usually a set of two) that run across the top of your vehicle.</p>
                                            <p><strong>Modular Roof Racks</strong>&nbsp;&ndash; These roof racks feature more than two roof bars and are fashioned in a modular design to create a singular full-rack on your roof.</p>
                                            <p><strong>Roof Rack Rollers</strong>&nbsp;&ndash; Roof rack rollers are singular bars that have a &lsquo;rolling&rsquo; mechanism which allows for the easy loading of long items such as ladders and planks from the rear of the vehicle. Most commonly, they are fitted as an addition to a roof rack rather than a standalone accessory.</p>
                                            <p><strong>Roof Rack Ladders</strong>&nbsp;&ndash; An additional accessory for roof racks/bars whereby a ladder is mounted to the rear of the vehicle to give you better access to the cargo secured on the roof racks, making it easier to load and unload goods.</p>
                                            <p><strong>Roof Rack Walkways/Crawler Boards</strong>&nbsp;&ndash; These types of roof accessories are attached to a full rack system, providing a stable platform for safe and easy roof access.</p>
                                            <p><strong>Pipe Tube/Carriers</strong>&nbsp;&ndash; Similar to your roof rack ladders, pipe carriers are an additional accessory that can be added to a roof rack which provides dedicated space to transporting pole, pipes, and plastic conduit.</p>
                                            <p><strong>Window Frails</strong>&nbsp;&ndash; Made from lightweight aluminium, these frails can be fitted to the side of your van to assist in the transportation of glass units and shop fronts. They can be fitted to a half or full-sized roof rack and are secured via a rubberised and spring pole system.</p>
                                        </div>
                                        <div className="image">
                                            <div className="image-aspect-ratio-placeholder" style={{ paddingBottom: '76.25%' }}>
                                                <Image
                                                    src="/uploads/Locks-Collage-High-Quality-1-image(960x732-crop).jpg"
                                                    alt="Roof Racks"
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, 50vw"
                                                    className="image-fit"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Locks - Image Right */}
                            <section className="block-columns-puff spacing-short">
                                <div className="column image-right">
                                    <div style={{ display: 'contents' }}>
                                        <div className="text">
                                            <h3>Locks</h3>
                                            <div className="text-content">
                                                <p>Investing in additional locks as part of your new van &lsquo;accessories&rsquo; enhances security to safeguard valuable cargo, deter potential theft, and to fortify entry points; acting as a formidable barrier against unauthorized access. We&rsquo;ve listed below the most common and effective types of locks on the market to help you navigate the process of increasing van security!</p>
                                                <p><strong>Slam Locks</strong><br />Slam locks are an important accessory to enhance the security of your van, acting as a deterrent to opportunistic thieves making it less vulnerable to theft. The automatic lock system takes effect when the doors are closed, eliminating the hassle of individually locking each door. In turn, slam locks offer the opportunity for the quick loading and unloading of goods and materials, whilst providing the driver peace of mind that the vehicle is secure.</p>
                                                <p><strong>Dead Locks</strong><br />A deadlock serves as a robust mechanical security measure, operating via a key mechanism whereby a bolt is extended through the van&rsquo;s bodywork to securely lock the vehicle. Deadlocks are tailored more towards cab doors which is the primary point of entry, opposed to the load area doors. Furthermore, It offers enhanced security and protection for van owners that are looking to further secure their vehicle.</p>
                                                <p><strong>Hook Locks</strong></p>
                                                <p>Hook locks are designed specifically to secure the side and rear doors of a van, which requires manual operation from the driver to unlock. This feature makes hook locks particularly suitable for individuals looking to secure the load space of their van when it&rsquo;s parked. It encompasses a robust design meaning that even under extreme force, any attempts made to gain unauthorized entry to the van are highly improbable.</p>
                                            </div>
                                        </div>
                                        <div className="image">
                                            <div className="image-aspect-ratio-placeholder" style={{ paddingBottom: '76.25%' }}>
                                                <Image
                                                    src="/uploads/Locks-Collage-image(960x732-crop).png"
                                                    alt="Locks"
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, 50vw"
                                                    className="image-fit"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Towbars - Image Right */}
                            <section className="block-columns-puff spacing-short">
                                <div className="column image-right">
                                    <div style={{ display: 'contents' }}>
                                        <div className="text">
                                            <h3>Towbars</h3>
                                            <div className="text-content">
                                                <p>Towbars are incredibly useful van accessories to have fitted to your van and are by far the most popular choice of accessory for multiple businesses. A towbar fosters the ability to create towing opportunities, equalling the total weight of your vehicle. This is especially important for businesses or individuals who need to transport heavy loads and additional cargo, providing a cost-effective solution.</p>
                                                <p>Assessing which towbar is most suitable for your &lsquo;towing needs&rsquo; can be difficult to navigate with so many variations on the market. Deciphering the right type of towbar for you will depend on the van you&rsquo;re driving and what you&rsquo;ll be towing.</p>
                                                <p><strong>Ball vs Ball and Pin</strong></p>
                                                <p>These are the main types of towbars that you will come across on the roads, both are fitted with a separate tow bar bracket subject to your van type. Ball towbars can support most of your recreational towing needs and are compatible with a large variety of vehicles.</p>
                                                <p>Swan neck towbars are another type of &lsquo;ball towbar&rsquo; which are less likely to trigger parking sensors due to their design, however they can be more expensive, and the tow ball height cannot be modified.</p>
                                                <p>Ball and Pin hitches are designed more towards agricultural and industrial towing due to their structure and wider functional capabilities. They are compromised of both a tow ball and a pin which allows for the attachment and towing of plant sized trailers and tow ropes.</p>
                                            </div>
                                        </div>
                                        <div className="image">
                                            <div className="image-aspect-ratio-placeholder" style={{ paddingBottom: '76.25%' }}>
                                                <Image
                                                    src="/uploads/Vehicle-Accessories-Collages-High-Quality-image(960x732-crop).jpg"
                                                    alt="Towbars"
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, 50vw"
                                                    className="image-fit"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Electrics and Safety Solutions */}
                            <section className="block-single-text align-left spacing-short">
                                <div className="text">
                                    <p><strong>Electrics</strong></p>
                                    <p>How do the electrics work? There are two different types of sockets when it comes to towbars either a 7-pin or 13-pin. The main differences between the two is that the 13-pin plug has more lighting functions which are essential when towing larger trailers, caravans or horseboxes; opposed to the 7-pin plug that only supports basic lighting functions such as indicators and brake lights which is the minimum standard for towing bike carriers/small trailers.</p>

                                    <h2>Vehicle Safety Solutions</h2>
                                    <p>The FHOSSField Pedestrian Detection Zone combines next-generation exclusion zone technology with advanced AI detection algorithms that pick up human silhouettes, to create a full coverage 24-hour pedestrian safety system.</p>
                                    <p><em><strong>&ldquo;Where there is light there is life&rdquo;</strong></em></p>
                                    <p>They have combined these technologies to bring this true turn-key solution to market, to provide both on-highway and off-highway vehicles with a single comprehensive pedestrian detection zone system.</p>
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
