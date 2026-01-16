import { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";

import { ReviewsList } from "@/components/about/reviews/ReviewsList";


export const metadata: Metadata = {
    title: "Customer Reviews",
    description: "Read what our satisfied customers say about their experience with Vanaways. We pride ourselves on 5-star service and quality vans.",
};

export default function ReviewsPage() {
    return (
        <main>
            <Breadcrumbs />

            <ReviewsList />

        </main>
    );
}
