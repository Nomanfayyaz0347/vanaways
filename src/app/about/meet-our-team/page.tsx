import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { TeamHeader } from "@/components/about/meet-our-team/TeamHeader";
import { TeamSections } from "@/components/about/meet-our-team/TeamSections";
import { ContactAboutSection } from "@/components/home/ContactAboutSection";
import { ReviewsSlider } from "@/components/home/reviews/ReviewsSlider";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Meet Our Team",
    description: "Get to know the dedicated team at Vanaways who are here to help you find your perfect new van.",
};

export default function MeetOurTeamPage() {
    return (
        <main>
            <Breadcrumbs />
            <TeamHeader />
            <TeamSections />
            <ContactAboutSection />
            <ReviewsSlider />
        </main>
    );
}
