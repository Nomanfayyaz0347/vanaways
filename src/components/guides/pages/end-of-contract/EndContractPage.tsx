import { Guide } from "../../guidesData";
import { GuideHeader } from "../../GuideHeader";
import { ContactSectionBlock } from "../../blocks/ContactSectionBlock";
import { getCloudinaryUrl } from '@/lib/cloudinary';

interface Props {
    guide: Guide;
}

export const EndContractPage = ({ guide }: Props) => {
    return (
        <div id="page">
            <div className="body">
                {/* Custom Header */}
                <section className="full-header-ctr full-header-guide">
                    <div className="full-header-background" id="full-header-background" style={{ backgroundImage: "url('')" }}></div>
                    <div className="full-header-intro ctr-double">
                        <div className="full-header-intro-heading text-white">
                            <picture className="flex aling-center justify-center">
                                <img src={getCloudinaryUrl("/themes/vanaways/img/logos/v-icon.svg")} alt="Vanaways" loading="lazy" width="41" height="41" />
                            </picture>

                            <h1>End of Contract</h1>
                            <p>Everything you need to know about taking care of your lease vehicle.</p>
                        </div>
                    </div>
                </section>

                <div className="topbottom main">
                    <div className="editor">
                        <div className="blog-article-body ctr-double" id="article-body">
                            <div className="blog-content">
                                <div className="blog-content-inner">
                                    <p>At the&nbsp;end of the leasing<strong>&nbsp;</strong>period, the vehicle is simply returned, checked over and payments cease, leaving you free to lease another car.</p>
                                    <p>In the lead-up to the end of your lease, we recommend you take the following steps to ensure that your vehicle is in excellent condition for when it is returned to your finance company.</p>
                                    <p>Re-read the BVRLA’s Fair Wear and Tear Guidelines along with those of your finance company and give yourself enough time to act on and repair anything that requires attention.</p>
                                    <p>Gather together any necessary documentation required for hand-back, these could include:</p>
                                    <ul>
                                        <li>All sets of keys</li>
                                        <li>The service book</li>
                                        <li>A copy of the MOT record (if applicable)</li>
                                        <li>The operation manual</li>
                                    </ul>
                                    <p>The assessor will note the condition of the car and the mileage and you will be asked to sign a returns form and a copy will be given to you to keep.</p>
                                    <p>You may be liable to pay some degree of fine if there is damage beyond what is considered reasonable so it is worth investing time and due care in the maintenance of your leased vehicle. Similarly, should you drive over the agreed mileage limit an excess mileage fee (charged per mile) will be charged as outlined in your agreement.</p>
                                </div>
                            </div>


                            <div className="blog-sharers">
                                <h4>Share</h4>
                                <div>
                                    <p className="share-button">
                                        <a className="share-facebook" href="https://www.facebook.com/sharer/sharer.php?u=https://vanaways.co.uk/guides/end-of-contract" title="Share by Facebook" target="_blank" rel="noreferrer">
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
                                        <a className="share-twitter" href="https://twitter.com/intent/tweet?text=https://vanaways.co.uk/guides/end-of-contract" title="Share by Twitter" target="_blank" rel="noreferrer">
                                            <svg id="Group_1789" data-name="Group 1789" xmlns="http://www.w3.org/2000/svg" width="29.535" height="29.535" viewBox="0 0 29.535 29.535">
                                                <circle id="Ellipse_4400" data-name="Ellipse 4400" cx="13.5" cy="13.5" r="13.5" transform="translate(0.956 1.089)" fill="#fff"></circle>
                                                <path id="Path_609" data-name="Path 609" d="M14.767,0A14.767,14.767,0,1,0,29.535,14.767,14.767,14.767,0,0,0,14.767,0Zm7.355,10.3a6.235,6.235,0,0,1-1.265,1.389.54.54,0,0,0-.194.422v.049a8.856,8.856,0,0,1-.571,3.082,9.026,9.026,0,0,1-1.681,2.817,8.3,8.3,0,0,1-3.643,2.407,9.113,9.113,0,0,1-2.864.445,8.743,8.743,0,0,1-4.39-1.183.253.253,0,0,1-.121-.28.243.243,0,0,1,.237-.183H8a5.889,5.889,0,0,0,3.292-1,3.2,3.2,0,0,1-2.526-2.17.167.167,0,0,1,.194-.216,2.93,2.93,0,0,0,.536.051h.068A3.191,3.191,0,0,1,7.7,12.993a.167.167,0,0,1,.247-.146,2.806,2.806,0,0,0,.727.282,3.191,3.191,0,0,1-.515-3.869.167.167,0,0,1,.274-.021A8.355,8.355,0,0,0,14.169,12.3h.016a.12.12,0,0,0,.117-.13,3.379,3.379,0,0,1,.074-1.166,3.091,3.091,0,0,1,2.079-2.223,3.418,3.418,0,0,1,1.008-.155,3.179,3.179,0,0,1,2.106.795.412.412,0,0,0,.274.1.418.418,0,0,0,.1-.014,5.888,5.888,0,0,0,1.554-.641.165.165,0,0,1,.243.194A3.154,3.154,0,0,1,20.9,10.4a5.709,5.709,0,0,0,1.018-.344.167.167,0,0,1,.2.239Z" fill="#64adf0"></path>
                                            </svg>
                                        </a>
                                    </p>
                                    <p className="share-button">
                                        <a className="share-linkedin" href="https://www.linkedin.com/shareArticle?mini=true&amp;url=https://vanaways.co.uk/guides/end-of-contract" title="Share by LinkedIn" target="_blank" rel="noreferrer">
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
                                        <a className="share-whatsapp" href="whatsapp://send?text=I'd like to share a link with you: https://vanaways.co.uk/guides/end-of-contract" data-action="share/whatsapp/share" title="Share by WhatsApp" target="_blank" rel="noreferrer">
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
                                        <a className="share-mail" href="mailto:?subject=I'd like to share a link with you&amp;body=https://vanaways.co.uk/guides/end-of-contract" title="Share by Email" target="_blank" rel="noreferrer">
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

                            <div className="view-more">
                                <a href="/news">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="8.434" height="12.503" viewBox="0 0 8.434 12.503">
                                        <path id="Path_10481" data-name="Path 10481" d="M974.917,946.017l4.491,5.424,4.491-5.424" transform="translate(952.692 -973.157) rotate(90)" fill="none" stroke="#e92a3e" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path>
                                    </svg>
                                    <span>
                                        Back&nbsp;to&nbsp;News
                                    </span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
