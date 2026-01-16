import { Guide } from "../../guidesData";
import { GuideHeader } from "../../GuideHeader";
import { ContactSectionBlock } from "../../blocks/ContactSectionBlock";

interface Props {
    guide: Guide;
}

export const FullMaintenancePage = ({ guide }: Props) => {
    return (
        <div id="page">
            <div className="body">
                <GuideHeader guide={guide} />

                <div className="flexible-content about-page" id="main">
                    <div className="ctr-double">
                        <div className="flexible-content-inner">
                            <section className="block-single-text align-left spacing-medium">
                                <div className="text">
                                    <div className="blog-content-inner">
                                        <p>If you choose to lease your next van it can be even more cost effective to include the service and maintenance package within your agreement.&nbsp;</p>
                                        <p>Maintaining your vehicle can soon add up, including it within your agreement ensures you have it all covered within one fixed monthly cost.&nbsp;</p>
                                        <p>Here&rsquo;s all you need to know about leasing with maintenance.&nbsp;</p>
                                        <h2>What is included?</h2>
                                        <p>Including maintenance can be a great idea, fixed monthly costs that cover you for the most common and costs associated with running any vehicle.&nbsp;</p>
                                        <p>What is included:</p>
                                        <h3>MOT</h3>
                                        <p>MOTs are included for the full length of the agreement, for new vans the first is due after 3 years.&nbsp;</p>
                                        <h3>Servicing</h3>
                                        <p>Routine servicing is included for the full term of the agreement, as part of any lease agreement you need to service the vehicle in accordance to the manufacturers schedule.</p>
                                        <h3>Breakdown</h3>
                                        <p>Breakdown cover is included which is essential to keep drivers mobile, most manufacturers offer 1 year&rsquo;s free cover but including a full maintenance package ensures you have cover for the full period of the contract.&nbsp;</p>
                                        <p>&nbsp;</p>
                                        <h2>What isn&rsquo;t included?</h2>
                                        <p>Always make sure you&rsquo;re well informed about what is and isn&rsquo;t included in the maintenance package.</p>
                                        <p>Normally the below aren&rsquo;t included:</p>
                                        <h3>Bodywork repairs</h3>
                                        <p>Wear and tear are completely normal especially during a long lease, however, when damage occurs as a result of an accident you will usually need to cover the repair costs although this is often covered by your insurance cover.&nbsp;</p>
                                        <h3><strong>Glass repairs</strong></h3>
                                        <p>Stone chips or windscreen repairs/repalcements aren't included, these though are normally included within your insurance cover.&nbsp;</p>
                                        <h3>Insurance</h3>
                                        <p>You must insure your vehicle regardless of what type of finance you take, normally insurance is not included within the maintenance package.</p>
                                        <p>We understand that everyone&rsquo;s requirements are different which is why our expert team is on hand to advise you on the best models and offer competitive rates. <a href="../contact.html">Get in touch</a> with us today for more information.</p>
                                    </div>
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
