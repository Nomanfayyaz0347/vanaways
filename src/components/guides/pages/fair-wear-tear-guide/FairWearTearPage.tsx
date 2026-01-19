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
                            <section className="block-single-text align-left spacing-medium" style={{ order: 1 }}>
                                <div className="text">
                                    <h2>End of your lease agreement</h2>
                                    <p>At the end of your lease agreement if the vehicle is being returned to the funder ( e.g Contract Hire &amp; Finanace Lease) it's condition needs to be to the standard as outlined in the BVRLA and finance company’s fair wear and tear guidelines.</p>
                                    <p>A representative from the finance provider will collect your vehicle and check its overall condition. All damage will be recorded, and in the event that the vehicle is returned in poorer condition than ‘fair wear and tear’ allows, you may be charged.</p>
                                    <p>The fair wear and tear guide is produced by the British Vehicle Rental and Leasing Association (BVRLA) and offers an industry-standard description of acceptable levels of fair wear and tear. We recommend that you read this information both at the start and again towards the end of your car lease.&nbsp;</p>
                                    <p>For more information from the BVRLA please see here <a href="https://www.bvrla.co.uk/guidance/fair-wear-tear.html">BVRLA</a></p>
                                    <p>Each finance company also produces its own set of fair wear and tear guidelines which we also recommend you read, below is some main points to consider.&nbsp;</p>
                                </div>
                            </section>

                            <section className="topbottom block-accent-text block-accent-text--one-column align-left spacing-medium" style={{ order: 2 }}>
                                <div className="text theme-dark-blue">
                                    <h2>Appraising your vehicle:</h2>
                                    <ul>
                                        <li>Appraise your vehicle a few weeks before its due to be returned to allow time to carry out any repairs that maybe required.</li>
                                        <li>Be honest, ask someone for a second opinion.&nbsp;</li>
                                        <li>Do so in good light, doing so in poor light can lead to things being missed.&nbsp;</li>
                                        <li>Always best to appraise the car once in a clean condition.</li>
                                        <li>Inspect and check all controls, lights and equipment.</li>
                                        <li>Check all tyres including any spare tyre to ensure not damaged.</li>
                                        <li>Check the funders alloy damage charges, they can often be a fixed cost and less than getting them repaired.&nbsp;</li>
                                    </ul>
                                </div>
                            </section>

                            <section className="topbottom block-accent-text block-accent-text--one-column align-left spacing-medium" style={{ order: 3 }}>
                                <div className="text theme-red">
                                    <h2>Ensure:</h2>
                                    <ul>
                                        <li>Your vehicle has been maintained according to manufacturer standards.</li>
                                        <li>Electronic features are working correctly.</li>
                                        <li>You have a full set of keys and documentation.</li>
                                        <li>The interior is in good condition.</li>
                                        <li>The exterior has only minor surface damage.</li>
                                    </ul>
                                </div>
                            </section>

                            <section className="topbottom block-accent-text block-accent-text--one-column align-left spacing-medium" style={{ order: 4 }}>
                                <div className="text theme-dark-blue">
                                    <h2>Common Problems:</h2>
                                    <ul>
                                        <li>Stains, rips, tears and burns on seat.</li>
                                        <li>Scratched or scuffed paintwork.</li>
                                        <li>Chips and dents on the bodywork.</li>
                                        <li>Damage to wheels and trims.</li>
                                        <li>Scratches over 25mm (relative to the vehicle's age and mileage).</li>
                                        <li>Scratches under 25mm (where the primer and bare metal is showing).</li>
                                        <li>Accident damage and dents.</li>
                                        <li>Missing sets of keys.</li>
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
