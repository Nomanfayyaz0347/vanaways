import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getCloudinaryUrl } from '@/lib/cloudinary';

export const RunningCostsContent = () => {
    return (
        <div className="flexible-content flexible-content--two-column about-page" id="main">
            <div className="ctr-double">
                <h4>Share</h4>
                <div className="flex-layout-wrapper" style={{ display: 'flex', gap: '40px', alignItems: 'flex-start' }}>
                    <div className="flexible-content-aside">
                        <div className="blog-sharers" style={{ position: 'sticky', top: '100px' }}>

                            <div style={{ display: 'grid', gap: '10px' }}>
                                <p className="share-button">
                                    <a className="share-facebook" href="https://www.facebook.com/sharer/sharer.php?u=https://vanaways.co.uk/electric-vehicles/running-costs" title="Share by Facebook" target="_blank">
                                        <svg id="Group_1788" data-name="Group 1788" xmlns="http://www.w3.org/2000/svg" width="29.577" height="29.577" viewBox="0 0 29.577 29.577">
                                            <g id="Layer_2" data-name="Layer 2" transform="translate(0 0)">
                                                <g id="_01.facebook" data-name="01.facebook">
                                                    <ellipse id="Ellipse_4401" data-name="Ellipse 4401" cx="14" cy="13.5" rx="14" ry="13.5" transform="translate(0.524 1.451)" fill="#fff"></ellipse>
                                                    <path id="Path_608" data-name="Path 608" d="M14.789,0A14.789,14.789,0,1,0,29.577,14.789,14.789,14.789,0,0,0,14.789,0Zm3.748,13.388-.245,2.061a.389.389,0,0,1-.389.346h-2.14V21.9a.276.276,0,0,1-.272.278H13.31a.276.276,0,0,1-.272-.28l.012-6.108H11.428a.389.389,0,0,1-.389-.389V13.347a.389.389,0,0,1,.389-.389h1.609v-2a3.213,3.213,0,0,1,3.386-3.567h1.648a.389.389,0,0,1,.389.389V9.517a.389.389,0,0,1-.389.389h-1.01c-1.094.018-1.3.541-1.3,1.323v1.722h2.4a.389.389,0,0,1,.378.436Z" fill="#405a9a"></path>
                                                </g>
                                            </g>
                                        </svg>
                                    </a>
                                </p>
                                <p className="share-button">
                                    <a className="share-twitter" href="https://twitter.com/intent/tweet?text=https://vanaways.co.uk/electric-vehicles/running-costs" title="Share by Twitter" target="_blank">
                                        <svg id="Group_1789" data-name="Group 1789" xmlns="http://www.w3.org/2000/svg" width="29.535" height="29.535" viewBox="0 0 29.535 29.535">
                                            <circle id="Ellipse_4400" data-name="Ellipse 4400" cx="13.5" cy="13.5" r="13.5" transform="translate(0.956 1.089)" fill="#fff"></circle>
                                            <path id="Path_609" data-name="Path 609" d="M14.767,0A14.767,14.767,0,1,0,29.535,14.767,14.767,14.767,0,0,0,14.767,0Zm7.355,10.3a6.235,6.235,0,0,1-1.265,1.389.54.54,0,0,0-.194.422v.049a8.856,8.856,0,0,1-.571,3.082,9.026,9.026,0,0,1-1.681,2.817,8.3,8.3,0,0,1-3.643,2.407,9.113,9.113,0,0,1-2.864.445,8.743,8.743,0,0,1-4.39-1.183.253.253,0,0,1-.121-.28.243.243,0,0,1,.237-.183H8a5.889,5.889,0,0,0,3.292-1,3.2,3.2,0,0,1-2.526-2.17.167.167,0,0,1,.194-.216,2.93,2.93,0,0,0,.536.051h.068A3.191,3.191,0,0,1,7.7,12.993a.167.167,0,0,1,.247-.146,2.806,2.806,0,0,0,.727.282,3.191,3.191,0,0,1-.515-3.869.167.167,0,0,1,.274-.021A8.355,8.355,0,0,0,14.169,12.3h.016a.12.12,0,0,0,.117-.13,3.379,3.379,0,0,1,.074-1.166,3.091,3.091,0,0,1,2.079-2.223,3.418,3.418,0,0,1,1.008-.155,3.179,3.179,0,0,1,2.106.795.412.412,0,0,0,.274.1.418.418,0,0,0,.1-.014,5.888,5.888,0,0,0,1.554-.641.165.165,0,0,1,.243.194A3.154,3.154,0,0,1,20.9,10.4a5.709,5.709,0,0,0,1.018-.344.167.167,0,0,1,.2.239Z" fill="#64adf0"></path>
                                        </svg>
                                    </a>
                                </p>
                                <p className="share-button">
                                    <a className="share-linkedin" href="https://www.linkedin.com/shareArticle?mini=true&amp;url=https://vanaways.co.uk/electric-vehicles/running-costs" title="Share by LinkedIn" target="_blank">
                                        <svg id="Group_1790" data-name="Group 1790" xmlns="http://www.w3.org/2000/svg" width="29.235" height="29.235" viewBox="0 0 29.235 29.235">
                                            <g id="Layer_2" data-name="Layer 2" transform="translate(0 0)">
                                                <g id="_10.linkedin" data-name="10.linkedin">
                                                    <ellipse id="Ellipse_4399" data-name="Ellipse 4399" cx="14" cy="13.5" rx="14" ry="13.5" transform="translate(0.432 1.451)" fill="#fff"></ellipse>
                                                    <path id="Path_610" data-name="Path 610" d="M14.618,0A14.618,14.618,0,1,0,29.235,14.618,14.618,14.618,0,0,0,14.618,0ZM10.9,21.432a.494.494,0,0,1-.494.494H8.3a.492.492,0,0,1-.494-.494V12.625a.494.494,0,0,1,.494-.494h2.1a.494.494,0,0,1,.494.494ZM9.359,11.3a1.992,1.992,0,1,0-.006,0ZM21.884,21.473a.454.454,0,0,1-.454.454H19.17a.454.454,0,0,1-.454-.454V17.341c0-.617.179-2.693-1.612-2.693-1.389,0-1.671,1.427-1.731,2.068v4.766a.454.454,0,0,1-.45.444H12.742a.452.452,0,0,1-.454-.454V12.587a.454.454,0,0,1,.454-.456h2.181a.456.456,0,0,1,.464.456v.769a3.1,3.1,0,0,1,2.91-1.371c3.612,0,3.591,3.374,3.591,5.226Z" fill="#2878b7"></path>
                                                </g>
                                            </g>
                                        </svg>
                                    </a>
                                </p>
                                <p className="share-button">
                                    <a className="share-whatsapp" href="whatsapp://send?text=I'd like to share a link with you: https://vanaways.co.uk/electric-vehicles/running-costs" data-action="share/whatsapp/share" title="Share by WhatsApp" target="_blank">
                                        <svg id="Group_1791" data-name="Group 1791" xmlns="http://www.w3.org/2000/svg" width="29.646" height="29.646" viewBox="0 0 29.646 29.646">
                                            <g id="Layer_2" data-name="Layer 2">
                                                <g id="_08.whatsapp" data-name="08.whatsapp">
                                                    <ellipse id="Ellipse_4398" data-name="Ellipse 4398" cx="14" cy="13.5" rx="14" ry="13.5" transform="translate(1.293 1.52)" fill="#fff"></ellipse>
                                                    <path id="Path_611" data-name="Path 611" d="M56.371,47.966l-.029-.029a5.756,5.756,0,0,0-9.2,6.676l.254.5-.474,2.3v.029L49.2,56.9l.519.257a5.75,5.75,0,0,0,6.651-9.19Zm-.23,6.436a2.4,2.4,0,0,1-1.274,1.11c-.975.236-2.459,0-4.318-1.718l-.023-.021c-1.617-1.51-2.046-2.768-1.95-3.764A2.387,2.387,0,0,1,49.5,48.6a.529.529,0,0,1,.829.2l.6,1.365a.527.527,0,0,1-.064.538l-.3.39a.517.517,0,0,0-.041.575A5.656,5.656,0,0,0,51.547,52.8a5.967,5.967,0,0,0,1.424,1.02.515.515,0,0,0,.564-.119l.349-.353a.53.53,0,0,1,.536-.164l1.424.41a.532.532,0,0,1,.3.8Z" transform="translate(-37.452 -37.239)" fill="#4cd360"></path>
                                                    <path id="Path_612" data-name="Path 612" d="M14.823,0A14.823,14.823,0,1,0,29.646,14.823,14.823,14.823,0,0,0,14.823,0ZM22.17,15a7.355,7.355,0,0,1-10.622,6.348l-3.706.882a.287.287,0,0,1-.3-.117.281.281,0,0,1-.045-.22l.78-3.788a7.353,7.353,0,1,1,13.9-3.1Z" fill="#4cd360"></path>
                                                </g>
                                            </g>
                                        </svg>
                                    </a>
                                </p>
                                <p className="share-button">
                                    <a className="share-mail" href="mailto:?subject=I'd like to share a link with you&amp;body=https://vanaways.co.uk/electric-vehicles/running-costs" title="Share by Email" target="_blank">
                                        <svg id="Group_1792" data-name="Group 1792" xmlns="http://www.w3.org/2000/svg" width="29.577" height="29.577" viewBox="0 0 29.577 29.577">
                                            <g id="Layer_2" data-name="Layer 2" transform="translate(0 0)">
                                                <g id="_01.facebook" data-name="01.facebook">
                                                    <path id="Path_608" data-name="Path 608" d="M14.789,0A14.789,14.789,0,1,0,29.577,14.789,14.789,14.789,0,0,0,14.789,0Z" fill="#e92a3e"></path>
                                                    <g id="email_7_" data-name="email (7)" transform="translate(7.21 -66.628)">
                                                        <g id="Group_30" data-name="Group 30" transform="translate(0.776 81.958)">
                                                            <g id="Group_29" data-name="Group 29" transform="translate(0 0)">
                                                                <path id="Path_15" data-name="Path 15" d="M35.271,277.251,34,278.525a1.405,1.405,0,0,1-1.946,0l-1.269-1.274-4.559,4.574a1.32,1.32,0,0,0,.556.125H39.274a1.318,1.318,0,0,0,.556-.125Z" transform="translate(-26.226 -277.251)" fill="#fff"></path>
                                                            </g>
                                                        </g>
                                                        <g id="Group_32" data-name="Group 32" transform="translate(0.776 76)">
                                                            <g id="Group_31" data-name="Group 31" transform="translate(0 0)">
                                                                <path id="Path_16" data-name="Path 16" d="M39.276,76H26.784a1.319,1.319,0,0,0-.556.125L31.1,81.014h0L32.686,82.6a.533.533,0,0,0,.689,0l1.584-1.589h0l4.872-4.888A1.318,1.318,0,0,0,39.276,76Z" transform="translate(-26.228 -76)" fill="#fff"></path>
                                                            </g>
                                                        </g>
                                                        <g id="Group_34" data-name="Group 34" transform="translate(0 76.746)">
                                                            <g id="Group_33" data-name="Group 33" transform="translate(0 0)">
                                                                <path id="Path_17" data-name="Path 17" d="M.142,101.212A1.316,1.316,0,0,0,0,101.8v7.993a1.315,1.315,0,0,0,.142.586l4.567-4.582Z" transform="translate(0 -101.212)" fill="#fff"></path>
                                                            </g>
                                                        </g>
                                                        <g id="Group_36" data-name="Group 36" transform="translate(10.448 76.746)">
                                                            <g id="Group_35" data-name="Group 35" transform="translate(0 0)">
                                                                <path id="Path_18" data-name="Path 18" d="M357.5,101.21l-4.567,4.582,4.567,4.582a1.316,1.316,0,0,0,.142-.586V101.8A1.316,1.316,0,0,0,357.5,101.21Z" transform="translate(-352.933 -101.21)" fill="#fff"></path>
                                                            </g>
                                                        </g>
                                                    </g>
                                                </g>
                                            </g>
                                        </svg>
                                    </a>
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flexible-content-inner" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                        <section className="topbottom block-columns-puff spacing-short" style={{ order: 1 }}>
                            <div className="column image-left">
                                <div className="image">
                                    <picture style={{ maxHeight: 'unset' }}>
                                        <Image
                                            src={getCloudinaryUrl("/uploads/closeup-motorhome-electricity-outlet-attached-white-rv-campervan_729110-267-image(960x732-crop).jpg")}
                                            alt="Electric Van Charging"
                                            width={960}
                                            height={732}
                                            style={{ width: '100%', height: 'auto' }}
                                        />
                                    </picture>
                                </div>
                                <div className="text">
                                    <h2>Running Costs</h2>
                                    <p>When you own an electric van, you’ll never pay hefty petrol station prices. In fact, charging an electric van overnight is estimated to cost £8.35 to fully charge a flat battery. Whereas, you’d need to spend £22.00 on diesel to cover 100 miles. Switching to an electric van could reduce your vehicle running costs. Thus, saving you money and reducing your outgoings each month.</p>
                                    <p>Also, if you’re registered as a company, you may be able to write off some of your household energy bills against VAT. This is because they energy you use to charge your electric van is a legitimate business cost. This will again keep running costs low and save you some pennies.</p>
                                </div>
                            </div>
                        </section>
                        <section className="topbottom block-columns-puff spacing-short" style={{ order: 3 }}>
                            <div className="image image-grid image-grid--one-column">
                                <div className="image-wrapper">
                                    <picture style={{ height: 'fit-content' }}>
                                        <Image src={getCloudinaryUrl("/uploads/Screenshot 2024-09-18 143100-image().png")} alt="Running Cost Chart 1" width={1440} height={1098} style={{ maxWidth: '100%', height: 'auto' }} />
                                    </picture>
                                </div>
                            </div>
                        </section>

                        <section className="block-columns-puff spacing-short" style={{ order: 4 }}>
                            <div className="image image-grid image-grid--two-column">
                                <div className="image-wrapper">
                                    <picture style={{ height: 'fit-content' }}>
                                        <Image src={getCloudinaryUrl("/uploads/Screenshot 2024-09-18 151848-image().png")} alt="Running Cost Chart 2" width={1440} height={1098} style={{ maxWidth: '100%', height: 'auto' }} />
                                    </picture>
                                </div>
                                <div className="image-wrapper">
                                    <picture style={{ height: 'fit-content' }}>
                                        <Image src={getCloudinaryUrl("/uploads/Screenshot 2024-09-18 151909-image().png")} alt="Running Cost Chart 3" width={1440} height={1098} style={{ maxWidth: '100%', height: 'auto' }} />
                                    </picture>
                                </div>
                            </div>
                        </section>

                        <section className="topbottom block-columns-puff spacing-short" style={{ order: 2 }}>
                            <div className="image image-grid image-grid--one-column">
                                <div className="image-wrapper">
                                    <picture style={{ height: 'fit-content' }}>
                                        <Image src={getCloudinaryUrl("/uploads/Screenshot 2024-09-18 153541-image().png")} alt="Running Cost Chart 4" width={1440} height={1098} style={{ maxWidth: '100%', height: 'auto' }} />
                                    </picture>
                                </div>
                            </div>
                        </section>

                        <section className="block-columns-puff spacing-short" style={{ order: 2 }}>
                            <div className="image image-grid image-grid--two-column">
                                <div className="image-wrapper">
                                    <picture style={{ height: 'fit-content' }}>
                                        <Image src={getCloudinaryUrl("/uploads/test-image().png")} alt="Running Cost Chart 5" width={1440} height={1098} style={{ maxWidth: '100%', height: 'auto' }} />
                                    </picture>
                                </div>
                                <div className="image-wrapper">
                                    <picture style={{ height: 'fit-content' }}>
                                        <Image src={getCloudinaryUrl("/uploads/Screenshot 2024-09-18 110914-image().png")} alt="Running Cost Chart 6" width={1440} height={1098} style={{ maxWidth: '100%', height: 'auto' }} />
                                    </picture>
                                </div>
                            </div>
                        </section>

                        <section className="topbottom block-accent-text block-accent-text--three-column align-left spacing-short" style={{ order: 6 }}>
                            <div className="text theme-red">
                                <h2>*Fewer parts</h2>
                                <p>Electric vans have fewer bits to go wrong electric drive trains have far fewer moving parts). A regular diesel engine can contain hundreds of working, moving parts which means there’s lots that can go wrong and parts that need replacing over time,</p>
                                <p>An electric van, in comparison, has a lot less to wear out, so maintenance costs are much lower when compared to ICE Vehicles.</p>
                            </div>
                            <div className="text theme-dark-blue">
                                <h2>*Regenerative braking</h2>
                                <p>One of the best things about electric vans is the regenerative braking system. It recycles energy that would usually be lost through heat and, instead, uses it to recharge the battery. It’s a great way to conserve energy and increase your EV range.</p>
                                <p>Braking becomes more efficient, placing less wear and tear on the brakes. Brake disks and pads still need maintaining but this needs to be done less often, saving you money.</p>
                            </div>
                            <div className="text theme-light-blue">
                                <h2><strong>*Cost efficiency</strong></h2>
                                <p>Research shows that an electric vehicle costs at least 30% less to service and maintain than a traditional vehicle (depending on the vehicle, of course).</p>
                                <p>One thing that is still comparable between traditional and electric vehicles, is tyre wear. Tyres will need to be changed regularly.</p>
                            </div>
                        </section>

                        <section className="block-single-text align-left spacing-short" style={{ order: 5 }}>
                            <div className="text">
                                <h2>Service Costs</h2>
                                <p>Electric vans are cheaper to maintain than diesel vans. This is because they have fewer moving parts. The engines are less prone to wear and tear, there are no pistons pumping up an down, no manual clutch to wear out and no oil to change. As a result, you can expect the servicing costs for electric vans to be cheaper. The motor in an electric van is used to recover energy each time you let up the accelerator, resulting in longer-lasting brake pads and discs.</p>
                                <p>&nbsp;</p>
                            </div>
                        </section>

                        <section className="topbottom block-columns-puff spacing-short" style={{ order: 7 }}>
                            <div className="image image-grid image-grid--three-column">
                                <div className="image-wrapper">
                                    <picture style={{ height: 'fit-content' }}>
                                        <Image src={getCloudinaryUrl("/uploads/Service Tyre-image().jpg")} alt="Service Tyre" width={1440} height={1098} style={{ maxWidth: '100%', height: 'auto' }} />
                                    </picture>
                                </div>
                                <div className="image-wrapper">
                                    <picture style={{ height: 'fit-content' }}>
                                        <Image src={getCloudinaryUrl("/uploads/eLECTRIC sERVICE-image().jpg")} alt="Electric Service" width={1440} height={1098} style={{ maxWidth: '100%', height: 'auto' }} />
                                    </picture>
                                </div>
                                <div className="image-wrapper">
                                    <picture style={{ height: 'fit-content' }}>
                                        <Image src={getCloudinaryUrl("/uploads/Electric Service 2-image().jpg")} alt="Electric Service 2" width={1440} height={1098} style={{ maxWidth: '100%', height: 'auto' }} />
                                    </picture>
                                </div>
                            </div>
                        </section>

                        <section className="block-single-text align-left spacing-short" style={{ order: 7 }}>
                            <div className="text">
                                <h2>Vanaways</h2>
                                <p>If you’re looking to start making business savings today, let the team at Vanaways help you. Reduce your running servicing costs by switching to an electric van today. With 1000’s of new vans available from manufacturers and around 100 used vans on site in Bristol, look no further than us! Start browsing with us today.</p>
                                <p><Link className="button" href="/vans/electric">New Electric Van Deals</Link></p>
                                <p><Link className="button" href="/finance">Electric Van Finance&nbsp;&nbsp;&nbsp;&nbsp;</Link></p>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};
