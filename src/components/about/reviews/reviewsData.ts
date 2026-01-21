export interface Review {
    name: string;
    image: string;
    date: string;
    rating: number; // Percentage width for the stars
    text: string;
}

export const reviewsData: Review[] = [
    {
        name: "Sarah Ward",
        image: "/themes/vanaways/img/reviews/Sarah-Ward.png",
        date: "01 September 2025",
        rating: 100,
        text: "\"We have used Vanaways on two occasions now and the customer service has always been great.  I contacted them as our team grew and withing 2 weeks we had the vans in our yard.  Quick and efficient service all round. Tyler in the delivery department kept me up to date throughout the process.  Would certainly recommend.\""
    },
    {
        name: "Michael Orimogunje",
        image: "/themes/vanaways/img/reviews/Michael-Orimogunje.png",
        date: "03 October 2025",
        rating: 100,
        text: "\"Vanaways is really great, from contacting them up to the delivery can't be smoother than it was. These guys are professionals and I believe the best in the industry. Thanks to Philip Jones, Ross Davies, Jihad Khan and one or two individuals I had contact with throughout the process. I recommend Vanaways and will use them again.\""
    },
    {
        name: "John Owens",
        image: "/themes/vanaways/img/reviews/John-Owens.png",
        date: "17 October 2025",
        rating: 100,
        text: "\"Fantastic service from start to finish. Liam took the time to listen to the vehicle that I wanted. Within 2 weeks the right vehicle was sourced and delivered\nJoe was on point with work out the logistics and taking care of my part ex with exception customer service\n\nThank you both\""
    },
    {
        name: "Charlie B",
        image: "/themes/vanaways/img/reviews/Charlie-B.png",
        date: "28 May 2025",
        rating: 100,
        text: "\"I recently bought a new Ranger Platinum from Vanaways. I dealt with Chris Baxter who helped make the whole process really straight forward and kept me up to date. I would highly recommend and look forward to further business! Many thanks\""
    },
    {
        name: "Stal",
        image: "/themes/vanaways/img/reviews/Stal.png",
        date: "31 October 2025",
        rating: 100,
        text: "\"Staff here are so courteous & helpful, genuine in how they talk rather than that dreaded ‘business speak’.\n\nReception and offices are modern & relaxing to be in, very cool music in background too!\n\nSome place just give you the basics - but I found Vanaways completely charming throughout, really appreciated thank you.\""
    }
];

export const awardsData = [
    "/uploads/Awards-Logos-3-image(400x400).png",
    "/uploads/Broker%20News%20Awards%20(1)%20(1)-image(400x400).png",
    "/uploads/CC%20AND%20V%20AWARDS-image(400x400).jpg",
    "/uploads/Awards-Logos-6-image(400x400).png",
    "/uploads/WVA_Finalist%20Logo-300x250-MPU-image(400x400).jpg",
    "/uploads/Awards-Logos-8-image(400x400).png"
];
