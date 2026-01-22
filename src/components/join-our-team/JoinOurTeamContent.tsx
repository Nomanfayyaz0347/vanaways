'use client';

import { ReviewsSlider } from "@/components/home/reviews/ReviewsSlider";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JoinTeamHeader } from "@/components/join-our-team/JoinTeamHeader";
import { OpenPositions } from "@/components/join-our-team/OpenPositions";
import { HowToApply } from "@/components/join-our-team/HowToApply";
import { ContactAboutSection } from "../home/ContactAboutSection";

export function JoinOurTeamContent() {
    return (
        <main>
            {/* Breadcrumbs */}
            <Breadcrumbs className="mb-4" />

            {/* Intro Section */}
            <JoinTeamHeader />

            {/* Positions & Apply Section */}
            <div className="join-team-page ctr-double">
                <div className="join-team-page-intro">
                    <h1>Our Open Positions</h1>
                </div>
                <div className="join-team-page-inner">
                    <OpenPositions />
                    <HowToApply />
                </div>
            </div>
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}
