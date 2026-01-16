import { Guide } from "../../guidesData";
import { GuideHeader } from "../../GuideHeader";
import { ContactSectionBlock } from "../../blocks/ContactSectionBlock";

interface Props {
    guide: Guide;
}

export const EndContractPage = ({ guide }: Props) => {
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
                                        <p>At the&nbsp;end of the leasing<strong>&nbsp;</strong>period, the vehicle is simply returned, checked over and payments cease, leaving you free to lease another car.</p>
                                        <p>In the lead-up to the end of your lease, we recommend you take the following steps to ensure that your vehicle is in excellent condition for when it is returned to your finance company.</p>
                                        <p>Re-read the BVRLA&rsquo;s Fair Wear and Tear Guidelines along with those of your finance company and give yourself enough time to act on and repair anything that requires attention.</p>
                                        <p>Gather together any necessary documentation required for hand-back, these could include:</p>
                                        <ul>
                                            <li>All sets of keys</li>
                                            <li>The service book</li>
                                            <li>A copy of the MOT record (if applicable)</li>
                                            <li>The operation manual</li>
                                        </ul>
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
