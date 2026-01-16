export type Position = {
    title: string;
    description: string;
    responsibilities: string[];
    skills: string[];
    experience: string;
    jobType: string;
    salary: string[];
    benefits: string[];
    schedule: string;
    pdfLink?: string;
};

export const positions: Position[] = [
    {
        title: "Customer Service Advisor",
        description: "An exciting opportunity has arisen within our company in Bristol. Vanaways are an online van sales and leasing business...",
        responsibilities: [
            "Investigating and dealing with customer queries after delivery",
            "Liaising with customers and suppliers",
            "Following up with customers after delivery",
            "Keep up to date records of all queries",
            "Working as part of a team – supporting, motivating and assisting colleagues",
            "Maintain high levels of customer service",
        ],
        skills: [
            "Investigating and dealing with customer queries after delivery",
            "Liaising with customers and suppliers",
            "Following up with customers after delivery",
            "Keep up to date records of all queries",
            "Working as part of a team – supporting, motivating and assisting colleagues",
            "Maintain high levels of customer service",
        ],
        experience: "Experience in the motor trade is not required however experience in a previous customer service role is desired.",
        jobType: "Full-time, permanent.",
        salary: ["Starting Salary £25,000 per year", "Quarterly bonus"],
        benefits: [
            "22 days holiday plus your birthday off, plus bank holidays",
            "Company events",
            "Staff benefits",
            "Company pension",
            "On-site parking",
        ],
        schedule: "Monday to Friday.",
        pdfLink: "https://vanaways.cms.automotus.uk/uploads/layer-20-0947e819@2x.jpg",
    },
    // Add more positions here as needed
];
