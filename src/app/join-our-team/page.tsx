import { Metadata } from "next";
import { JoinOurTeamContent } from "@/components/join-our-team/JoinOurTeamContent";

export const metadata: Metadata = {
    title: "Join Our Team | Vanaways",
    description: "Build your career with Vanaways. Explore exciting opportunities and join our growing team today.",
};

export default function JoinOurTeamPage() {
    return <JoinOurTeamContent />;
}
