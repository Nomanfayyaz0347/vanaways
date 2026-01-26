import { getCloudinaryUrl } from '@/lib/cloudinary';

export interface BlogPost {
    id: number;
    title: string;
    href: string;
    image: string;
    alt: string;
    author: string;
    date: string;
}

export const blogData: BlogPost[] = [
    {
        id: 1,
        title: "The Vanaways Roundup: Best Small Vans for 2026",
        href: "/news/the-vanaways-roundup-best-small-vans-for-2026",
        image: getCloudinaryUrl("/uploads/PHOTO-2025-05-01-16-43-21%202%20(1)-image(800x600-crop).jpg"),
        alt: "The Vanaways Roundup: Best Small Vans for 2026",
        author: "Hannah Hill",
        date: "8th Jan 2026"
    },
    {
        id: 2,
        title: "Farizon SV Electric Van – Full Vanaways Review",
        href: "/news/farizon-sv-electric-van-full-vanaways-review",
        image: getCloudinaryUrl("/uploads/Farizon%20HH%201-image(240x177-crop).jpg"),
        alt: "Farizon SV Electric Van – Full Vanaways Review",
        author: "Hannah Hill",
        date: "6th Jan 2026"
    },
    {
        id: 3,
        title: "Vanaways Officially Opens Bridgend Hub – The First in its Nationwide ‘Vanaways Connect’ Network",
        href: "/news/vanaways-officially-opens-bridgend-hub-the-first-in-its-nationwide-vanaways-connect-network",
        image: getCloudinaryUrl("/uploads/DSC03622%20(2)-image(240x177-crop).jpg"),
        alt: "Vanaways Officially Opens Bridgend Hub",
        author: "Hannah Hill",
        date: "4th Dec 2025"
    },
    {
        id: 4,
        title: "Vanaways Strengthens Operational Safety Through Strategic Fleet Partnership with FHOSS",
        href: "/news/vanaways-strengthens-operational-safety-through-strategic-fleet-partnership-with-fhoss",
        image: getCloudinaryUrl("/uploads/DSC03584_1_35-image(240x177-crop).jpg"),
        alt: "Vanaways Strengthens Operational Safety",
        author: "Hannah Hill",
        date: "27th Nov 2025"
    }
];
