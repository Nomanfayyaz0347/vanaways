import { getCloudinaryUrl } from '@/lib/cloudinary';

export interface BlogPost {
    id: number;
    title: string;
    slug: string;
    date: string;
    author: string;
    authorIcon: string;
    image: string;
    srcset: string;
    link: string;
    tags?: string[];
    content: string;
}

export const blogPosts: BlogPost[] = [
    {
        id: 1,
        title: "The Vanaways Roundup: Best Small Vans for 2026",
        slug: "the-vanaways-roundup-best-small-vans-for-2026",
        date: "8th Jan 2026",
        author: "Hannah Hill",
        authorIcon: getCloudinaryUrl("/themes/vanaways/img/logos/v-icon.svg"),
        image: getCloudinaryUrl("/uploads/PHOTO-2025-05-01-16-43-21%202%20(1)-image(800x600-crop).jpg"),
        srcset: `${getCloudinaryUrl("/uploads/PHOTO-2025-05-01-16-43-21 2 (1)-image(800x600-crop).jpg")} 1x, ${getCloudinaryUrl("/uploads/PHOTO-2025-05-01-16-43-21 2 (1)-image(1600x1200-crop).jpg")} 2x`,
        link: "/news/the-vanaways-roundup-best-small-vans-for-2026",
        tags: ["van advice", "van review"],
        content: "<p>Content coming soon...</p>"
    },
    {
        id: 2,
        title: "Farizon SV Electric Van – Full Vanaways Review",
        slug: "farizon-sv-electric-van-full-vanaways-review",
        date: "6th Jan 2026",
        author: "Hannah Hill",
        authorIcon: getCloudinaryUrl("/uploads/v-icon.svg"),
        image: getCloudinaryUrl("/uploads/Farizon%20HH%201-image(800x600-crop).jpg"),
        srcset: `${getCloudinaryUrl("/uploads/Farizon HH 1-image(800x600-crop).jpeg")} 1x, ${getCloudinaryUrl("/uploads/Farizon HH 1-image(1600x1200-crop).jpeg")} 2x`,
        link: "/news/farizon-sv-electric-van-full-vanaways-review",
        tags: ["van review"],
        content: "<p>Content coming soon...</p>"
    },
    {
        id: 3,
        title: "Vanaways Officially Opens Bridgend Hub – The First in its Nationwide 'Vanaways Connect' Network",
        slug: "vanaways-officially-opens-bridgend-hub-the-first-in-its-nationwide-vanaways-connect-network",
        date: "4th Dec 2025",
        author: "Hannah Hill",
        authorIcon: getCloudinaryUrl("/themes/vanaways/img/logos/v-icon.svg"),
        image: getCloudinaryUrl("/uploads/DSC03622%20(2)-image(800x600-crop).jpg"),
        srcset: `${getCloudinaryUrl("/uploads/DSC03622 (2)-image(800x600-crop).JPG")} 1x, ${getCloudinaryUrl("/uploads/DSC03622 (2)-image(1600x1200-crop).JPG")} 2x`,
        link: "/news/vanaways-officially-opens-bridgend-hub-the-first-in-its-nationwide-vanaways-connect-network",
        tags: ["press release"],
        content: `<h2 style="text-align: center;"><strong>Vanaways Officially Opens Bridgend Hub – The First in its Nationwide 'Vanaways Connect' Network</strong></h2>
<p><strong>Bridgend, South Wales – 17 November 2025</strong> – Vanaways is proud to announce the official opening of its brand-new Bridgend Hub, the first site in its ambitious new Vanaways Connect network. This milestone marks the beginning of a nationwide rollout aimed at bringing Vanaways’ renowned scale, efficiency, and customer-first approach to a more local level.</p>
<h3><strong>A Strategic Move for Regional Growth</strong></h3>
<p>The Bridgend facility will serve as a cornerstone in the company’s regional network, enabling:</p>
<ul>
<li>Faster access to vehicles, advice and aftersales support for local businesses and fleet operators.</li>
<li>Personalised, local service delivered by a growing team that blends new talent with experienced Vanaways staff.</li>
<li>Greater flexibility and efficiency for customers across South Wales and the South West — powered by national buying strength and backed by best-in-class systems.</li>
</ul>
<p>The hub currently operates with a team of seven — including General Manager Ross Davies — with three further additions set to join in January. As Ross explains, the team has already hit the ground running:</p>
<blockquote>
<p>“The energy in this hub is incredible. We’re getting up to speed, performing well, and embedding in together. January will be the moment we really turn the dial up and hit the ground running.”</p>
</blockquote>
<p>Ross, who has now been with Vanaways for four months, began by selling vans on the ground to fully understand the Vanaways way of doing things: its culture, values, processes, and systems. That hands-on approach has shaped the development of the hub and the wider Connect model.</p>
<hr>
<h3><strong>Building a Hub With a Clear Purpose</strong></h3>
<p>The Bridgend Hub has been designed as an extension of the company’s Bristol headquarters — a dedicated, purely sales-focused environment built to provide fluid, consultative support to customers.</p>
<p>The team has been trained to go beyond first-layer conversations, using a second layer of qualifying questions to better understand each customer’s needs. This approach ensures that customers receive the right vehicle, the right advice, and the right finance options — all delivered through a genuinely consultative sales process.</p>
<p>Much of the early work in Bridgend has centred around:</p>
<ul>
<li>Getting the office set up efficiently and embedding company culture from day one.</li>
<li>Familiarising the team with established processes and newly implemented systems.</li>
<li>Creating an environment where knowledge is constantly shared and problems are solved collaboratively.</li>
<li>Ensuring staff have the motivation, structure, and support to succeed.</li>
</ul>
<blockquote>
<p>The result is a tight, dynamic team that Ross describes as “fluid — constantly bouncing off each other to deliver better outcomes for customers.”</p>
<p>&nbsp;</p>
<p><img src="../uploads/Screenshot%202025-12-04%20at%2016.11.13.png" alt="" width="853" height="228"></p>
<p>&nbsp;</p>
</blockquote>
<h3><strong>Marking a Pivotal Point in Our Journey</strong></h3>
<p>The opening of the Bridgend hub marks a significant point in Vanaways’ ongoing growth journey. It reflects the company’s continued investment in people, infrastructure, and technology — ensuring that every customer, wherever they are in the UK, benefits from a seamless, localised experience backed by national strength.</p>
<p>Serving as the operational blueprint for future Connect sites across the UK, the Bridgend Hub will provide dedicated on-the-ground support for local businesses, sole traders, and fleet operators — combining Vanaways’ national buying power with a responsive, regionally focused customer experience.</p>
<blockquote>
<p>“Our Bridgend launch is a proud moment for everyone at Vanaways,” added Ross Davies. “It represents our commitment to innovation, growth and community engagement — and it’s just the beginning of what’s to come.”</p>
</blockquote>
<p>Managing Director Chris Jakeways echoed this sentiment:</p>
<blockquote>
<p>“The Bridgend Hub represents what Vanaways Connect is all about – being closer to our customers, understanding their needs in real time, and delivering the same great value and efficiency with even more personal service. It’s a huge step forward and a clear sign of our long-term commitment to regional growth.”</p>
</blockquote>
<p>The opening also marks the first major milestone under Ross’s leadership as General Manager of Vanaways Connect. With over 14 years in the industry — including time with LCV Group (formerly Low Cost Vans) — Ross brings deep regional insight and a clear vision for how each hub will operate.</p>
<hr>
<h3><strong>Looking Ahead – Local Presence, Nationwide Strength</strong></h3>
<p>The Bridgend Hub is the first of several new regional centres planned under the Vanaways Connect programme, with further locations across England and Scotland scheduled for 2026. Each new hub will be built using the learnings from Bridgend — from culture and systems to consultative selling and team structure — ensuring consistency, quality, and performance across the network.</p>
<p>These regional hubs will enhance Vanaways’ ability to deliver fast, personalised, technology-driven support while maintaining the efficiencies of a nationwide operation that define the brand.</p>
<hr>
<p><strong>About Vanaways</strong></p>
<p>Vanaways is one of the UK’s leading independent van retailers, offering new and used commercial vehicles to businesses nationwide. Through innovation, scale, and a customer-first mindset, Vanaways continues to redefine the vehicle supply experience for commercial customers across every region of the UK.</p>
<p>&nbsp;</p>`
    },
    {
        id: 4,
        title: "Vanaways Strengthens Operational Safety Through Strategic Fleet Partnership with FHOSS",
        slug: "vanaways-strengthens-operational-safety-through-strategic-fleet-partnership-with-fhoss",
        date: "27th Nov 2025",
        author: "Hannah Hill",
        authorIcon: getCloudinaryUrl("/themes/vanaways/img/logos/v-icon.svg"),
        image: getCloudinaryUrl("/uploads/DSC03584_1_35-image(800x600-crop).jpg"),
        srcset: `${getCloudinaryUrl("/uploads/DSC03584_1_35-image(800x600-crop).jpg")} 1x, ${getCloudinaryUrl("/uploads/DSC03584_1_35-image(1600x1200-crop).jpg")} 2x`,
        link: "/news/vanaways-strengthens-operational-safety-through-strategic-fleet-partnership-with-fhoss",
        tags: ["press release", "van advice"],
        content: "<p>Content coming soon...</p>"
    },
    {
        id: 5,
        title: "Vanaways Powers Vanr’s Nationwide Delivery Growth with Reliable New Fleet",
        slug: "vanaways-powers-vanrs-nationwide-delivery-growth-with-reliable-new-fleet",
        date: "19th Nov 2025",
        author: "Hannah Hill",
        authorIcon: getCloudinaryUrl("/themes/vanaways/img/logos/v-icon.svg"),
        image: getCloudinaryUrl("/uploads/DSC03479_2_61-image(800x600-crop).jpg"),
        srcset: `${getCloudinaryUrl("/uploads/DSC03479_2_61-image(800x600-crop).jpg")} 1x, ${getCloudinaryUrl("/uploads/DSC03479_2_61-image(1600x1200-crop).jpg")} 2x`,
        link: "/news/vanaways-powers-vanrs-nationwide-delivery-growth-with-reliable-new-fleet",
        tags: ["press release"],
        content: "<p>Content coming soon...</p>"
    },
    {
        id: 6,
        title: "Vanaways Delivers Electric Fleet to Santis Global with Custom Cube Branding",
        slug: "vanaways-delivers-electric-fleet-to-santis-global-with-custom-cube-branding",
        date: "13th Nov 2025",
        author: "Hannah Hill",
        authorIcon: getCloudinaryUrl("/themes/vanaways/img/logos/v-icon.svg"),
        image: getCloudinaryUrl("/uploads/Screenshot%202025-11-10%20at%2015.19.53%20(1)-image(800x600-crop).png"),
        srcset: `${getCloudinaryUrl("/uploads/Screenshot 2025-11-10 at 15.19.53 (1)-image(800x600-crop).png")} 1x, ${getCloudinaryUrl("/uploads/Screenshot 2025-11-10 at 15.19.53 (1)-image(1600x1200-crop).png")} 2x`,
        link: "/news/vanaways-delivers-electric-fleet-to-santis-global-with-custom-cube-branding",
        tags: ["press release"],
        content: "<p>Content coming soon...</p>"

    },
    {
        id: 7,
        title: "Top Winter Checks with Vanaways",
        slug: "top-winter-checks-with-vanaways",
        date: "11th Nov 2025",
        author: "Hannah Hill",
        authorIcon: getCloudinaryUrl("/themes/vanaways/img/logos/v-icon.svg"),
        image: getCloudinaryUrl("/uploads/Screenshot_2025-11-11_at_10.53.05_50-image(800x600-crop).png"),
        srcset: `${getCloudinaryUrl("/uploads/Screenshot_2025-11-11_at_10.53.05_50-image(800x600-crop).png")} 1x, ${getCloudinaryUrl("/uploads/Screenshot_2025-11-11_at_10.53.05_50-image(1600x1200-crop).png")} 2x`,
        link: "/news/top-winter-checks-with-vanaways",
        tags: ["van advice"],
        content: "<p>Content coming soon...</p>"
    },
    {
        id: 8,
        title: "Vanaways Raises £500 for Macmillan Cancer Support at Annual Coffee Morning",
        slug: "vanaways-raises-500-for-macmillan-cancer-support-at-annual-coffee-morning",
        date: "6th Oct 2025",
        author: "Vanaways",
        authorIcon: getCloudinaryUrl("/themes/vanaways/img/logos/v-icon.svg"),
        image: getCloudinaryUrl("/uploads/Image%20(7)-image(800x600-crop).jpg"),
        srcset: `${getCloudinaryUrl("/uploads/Image (7)-image(800x600-crop).jpg")} 1x, ${getCloudinaryUrl("/uploads/Image (7)-image(1600x1200-crop).jpg")} 2x`,
        link: "/news/vanaways-raises-500-for-macmillan-cancer-support-at-annual-coffee-morning",
        tags: ["press release"],
        content: "<p>Content coming soon...</p>"
    },
    {
        id: 9,
        title: "Dropless Partners with Vanaways to Redefine Mobile Fleet Maintenance",
        slug: "dropless-partners-with-vanaways-to-redefine-mobile-fleet-maintenance",
        date: "1st Oct 2025",
        author: "Vanaways",
        authorIcon: getCloudinaryUrl("/themes/vanaways/img/logos/v-icon.svg"),
        image: getCloudinaryUrl("/uploads/Screenshot%202025-09-29%20at%2013.57.44-image(800x600-crop).png"),
        srcset: `${getCloudinaryUrl("/uploads/Screenshot 2025-09-29 at 13.57.44-image(800x600-crop).png")} 1x, ${getCloudinaryUrl("/uploads/Screenshot 2025-09-29 at 13.57.44-image(1600x1200-crop).png")} 2x`,
        link: "/news/dropless-partners-with-vanaways-to-redefine-mobile-fleet-maintenance",
        tags: ["press release"],
        content: "<p>Content coming soon...</p>"
    },
    {
        id: 10,
        title: "Vanaways Supports 7 Days in Growth Phase",
        slug: "vanaways-supports-7-days-in-growth-phase",
        date: "17th Sep 2025",
        author: "Vanaways",
        authorIcon: getCloudinaryUrl("/themes/vanaways/img/logos/v-icon.svg"),
        image: getCloudinaryUrl("/uploads/IMG-2_50-image(800x600-crop).jpg"),
        srcset: `${getCloudinaryUrl("/uploads/IMG-2_50-image(800x600-crop).jpg")} 1x, ${getCloudinaryUrl("/uploads/IMG-2_50-image(1600x1200-crop).jpg")} 2x`,
        link: "/news/vanaways-supports-7-days-in-growth-phase",
        tags: ["press release"],
        content: "<p>Content coming soon...</p>"
    },
    {
        id: 11,
        title: "Growing Security Firm Strengthens Fleet with Support from Vanaways",
        slug: "growing-security-firm-strengthens-fleet-with-support-from-vanaways",
        date: "11th Sep 2025",
        author: "Hannah Hill",
        authorIcon: getCloudinaryUrl("/themes/vanaways/img/logos/v-icon.svg"),
        image: getCloudinaryUrl("/uploads/Gabby%20Photo%203-image(800x600-crop).jpg"),
        srcset: `${getCloudinaryUrl("/uploads/Gabby Photo 3-image(800x600-crop).jpg")} 1x, ${getCloudinaryUrl("/uploads/Gabby Photo 3-image(1600x1200-crop).jpg")} 2x`,
        link: "/news/growing-security-firm-strengthens-fleet-with-support-from-vanaways",
        tags: ["press release"],
        content: "<p>Content coming soon...</p>"
    },
    {
        id: 12,
        title: "Vanaways Connect Strengthens Team with Four New Appointments Across Fleet and Sales",
        slug: "vanaways-connect-strengthens-team-with-four-new-appointments-across-fleet-and-sales",
        date: "28th Aug 2025",
        author: "Hannah Hill",
        authorIcon: getCloudinaryUrl("/themes/vanaways/img/logos/v-icon.svg"),
        image: getCloudinaryUrl("/uploads/DSC03140-image(800x600-crop).jpg"),
        srcset: `${getCloudinaryUrl("/uploads/DSC03140-image(800x600-crop).jpg")} 1x, ${getCloudinaryUrl("/uploads/DSC03140-image(1600x1200-crop).jpg")} 2x`,
        link: "/news/vanaways-connect-strengthens-team-with-four-new-appointments-across-fleet-and-sales",
        tags: ["press release"],
        content: "<p>Content coming soon...</p>"
    }
];
