export interface BlogPost {
    id: number;
    title: string;
    date: string;
    author: string;
    authorIcon: string;
    image: string;
    srcset: string;
    link: string;
    tags?: string[];
}

export const blogPosts: BlogPost[] = [
    {
        id: 1,
        title: "The Vanaways Roundup: Best Small Vans for 2026",
        date: "8th Jan 2026",
        author: "Hannah Hill",
        authorIcon: "/themes/vanaways/img/logos/v-icon.svg",
        image: "/uploads/PHOTO-2025-05-01-16-43-21%202%20(1)-image(800x600-crop).jpg",
        srcset: "/uploads/PHOTO-2025-05-01-16-43-21 2 (1)-image(800x600-crop).jpg 1x, /uploads/PHOTO-2025-05-01-16-43-21 2 (1)-image(1600x1200-crop).jpg 2x",
        link: "#",
        tags: ["van advice", "van review"]
    },
    {
        id: 2,
        title: "Farizon SV Electric Van – Full Vanaways Review",
        date: "6th Jan 2026",
        author: "Hannah Hill",
        authorIcon: "/uploads/v-icon.svg",
        image: "/uploads/Farizon%20HH%201-image(800x600-crop).jpg",
        srcset: "/uploads/Farizon HH 1-image(800x600-crop).jpeg 1x, /uploads/Farizon HH 1-image(1600x1200-crop).jpeg 2x",
        link: "#",
        tags: ["van review"]
    },
    {
        id: 3,
        title: "Vanaways Officially Opens Bridgend Hub – The First in its Nationwide 'Vanaways Connect' Network",
        date: "4th Dec 2025",
        author: "Hannah Hill",
        authorIcon: "/themes/vanaways/img/logos/v-icon.svg",
        image: "/uploads/DSC03622%20(2)-image(800x600-crop).jpg",
        srcset: "/uploads/DSC03622 (2)-image(800x600-crop).JPG 1x, /uploads/DSC03622 (2)-image(1600x1200-crop).JPG 2x",
        link: "#",
        tags: ["press release"]
    },
    {
        id: 4,
        title: "Vanaways Strengthens Operational Safety Through Strategic Fleet Partnership with FHOSS",
        date: "27th Nov 2025",
        author: "Hannah Hill",
        authorIcon: "/themes/vanaways/img/logos/v-icon.svg",
        image: "/uploads/DSC03584_1_35-image(800x600-crop).jpg",
        srcset: "/uploads/DSC03584_1_35-image(800x600-crop).jpg 1x, /uploads/DSC03584_1_35-image(1600x1200-crop).jpg 2x",
        link: "#",
        tags: ["press release", "van advice"]
    },
    {
        id: 5,
        title: "Vanaways Powers Vanr’s Nationwide Delivery Growth with Reliable New Fleet",
        date: "19th Nov 2025",
        author: "Hannah Hill",
        authorIcon: "/themes/vanaways/img/logos/v-icon.svg",
        image: "/uploads/DSC03479_2_61-image(800x600-crop).jpg",
        srcset: "/uploads/DSC03479_2_61-image(800x600-crop).jpg 1x, /uploads/DSC03479_2_61-image(1600x1200-crop).jpg 2x",
        link: "#",
        tags: ["press release"]
    },
    {
        id: 6,
        title: "Vanaways Delivers Electric Fleet to Santis Global with Custom Cube Branding",
        date: "13th Nov 2025",
        author: "Hannah Hill",
        authorIcon: "/themes/vanaways/img/logos/v-icon.svg",
        image: "/uploads/Screenshot%202025-11-10%20at%2015.19.53%20(1)-image(800x600-crop).png",
        srcset: "/uploads/Screenshot 2025-11-10 at 15.19.53 (1)-image(800x600-crop).png 1x, /uploads/Screenshot 2025-11-10 at 15.19.53 (1)-image(1600x1200-crop).png 2x",
        link: "#",
        tags: ["press release"]
    },
    {
        id: 7,
        title: "Top Winter Checks with Vanaways",
        date: "11th Nov 2025",
        author: "Hannah Hill",
        authorIcon: "/themes/vanaways/img/logos/v-icon.svg",
        image: "/uploads/Screenshot_2025-11-11_at_10.53.05_50-image(800x600-crop).png",
        srcset: "/uploads/Screenshot_2025-11-11_at_10.53.05_50-image(800x600-crop).png 1x, /uploads/Screenshot_2025-11-11_at_10.53.05_50-image(1600x1200-crop).png 2x",
        link: "#",
        tags: ["van advice"]
    },
    {
        id: 8,
        title: "Vanaways Raises £500 for Macmillan Cancer Support at Annual Coffee Morning",
        date: "6th Oct 2025",
        author: "Vanaways",
        authorIcon: "/themes/vanaways/img/logos/v-icon.svg",
        image: "/uploads/Image%20(7)-image(800x600-crop).jpg",
        srcset: "/uploads/Image (7)-image(800x600-crop).jpg 1x, /uploads/Image (7)-image(1600x1200-crop).jpg 2x",
        link: "#",
        tags: ["press release"]
    },
    {
        id: 9,
        title: "Dropless Partners with Vanaways to Redefine Mobile Fleet Maintenance",
        date: "1st Oct 2025",
        author: "Vanaways",
        authorIcon: "/themes/vanaways/img/logos/v-icon.svg",
        image: "/uploads/Screenshot%202025-09-29%20at%2013.57.44-image(800x600-crop).png",
        srcset: "/uploads/Screenshot 2025-09-29 at 13.57.44-image(800x600-crop).png 1x, /uploads/Screenshot 2025-09-29 at 13.57.44-image(1600x1200-crop).png 2x",
        link: "#",
        tags: ["press release"]
    },
    {
        id: 10,
        title: "Vanaways Supports 7 Days in Growth Phase",
        date: "17th Sep 2025",
        author: "Vanaways",
        authorIcon: "/themes/vanaways/img/logos/v-icon.svg",
        image: "/uploads/IMG-2_50-image(800x600-crop).jpg",
        srcset: "/uploads/IMG-2_50-image(800x600-crop).jpg 1x, /uploads/IMG-2_50-image(1600x1200-crop).jpg 2x",
        link: "#",
        tags: ["press release"]
    },
    {
        id: 11,
        title: "Growing Security Firm Strengthens Fleet with Support from Vanaways",
        date: "11th Sep 2025",
        author: "Hannah Hill",
        authorIcon: "/themes/vanaways/img/logos/v-icon.svg",
        image: "/uploads/Gabby%20Photo%203-image(800x600-crop).jpg",
        srcset: "/uploads/Gabby Photo 3-image(800x600-crop).jpg 1x, /uploads/Gabby Photo 3-image(1600x1200-crop).jpg 2x",
        link: "#",
        tags: ["press release"]
    },
    {
        id: 12,
        title: "Vanaways Connect Strengthens Team with Four New Appointments Across Fleet and Sales",
        date: "28th Aug 2025",
        author: "Hannah Hill",
        authorIcon: "/themes/vanaways/img/logos/v-icon.svg",
        image: "/uploads/DSC03140-image(800x600-crop).jpg",
        srcset: "/uploads/DSC03140-image(800x600-crop).jpg 1x, /uploads/DSC03140-image(1600x1200-crop).jpg 2x",
        link: "#",
        tags: ["press release"]
    }
];
