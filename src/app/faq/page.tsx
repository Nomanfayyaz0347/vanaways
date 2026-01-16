
import { Metadata } from "next";
import { FAQPageContent } from "@/components/faq/FAQPageContent";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";

export const metadata: Metadata = {
    title: "Frequently Asked Questions | Vanaways | Van Sales UK",
    description: "Find answers to frequently asked questions about buying, leasing, and maintaining vans from Vanaways. Learn about our services, warranty, financing options, and more.",
};

export default function FAQPage() {
    return (
        <main>
            <Breadcrumbs />
            <FAQPageContent />
        </main>
    );
}
