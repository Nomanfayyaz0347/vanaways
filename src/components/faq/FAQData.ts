
export interface FAQItem {
    question: string;
    answer: string;
}

export interface FAQCategory {
    id: string;
    title: string;
    description?: string;
    icon?: React.ReactNode;
    items: FAQItem[];
    headerIcon?: React.ReactNode; // For the section header
}

export const faqData: FAQCategory[] = [
    {
        id: "faq-1",
        title: "Before You Buy",
        description: "Get answers to all your questions before purchasing your van.",
        items: [
            {
                question: "Am I eligible for finance?",
                answer: "Any person over the age of 18, and any business can apply for finance with us. We work as a credit broker, and so acceptance is at the discretion of our carefully selected finance providers. All applications are subject to a credit check and affordability assessment."
            },
            {
                question: "When do I need to pay a deposit?",
                answer: "In order to secure a vehicle, we require a small holding deposit. This can be as little as £250 for a used van, or £500 for a new van. Balance payments are not due until the van is ready, our sales team will keep you up to date."
            },
            {
                question: "How quickly can I get my vehicle?",
                answer: "Most of our used vans are ready to go as soon as today! However, if the van is new into stock, we may need some time to prepare it to our high standards. With new vans, delivery for in stock vans typically within 7-10 working days. For new vans not in stock, factory order times can take up to 6 months. Our sales team will keep you up to date."
            },
            {
                question: "Can you view your vans or test drive them?",
                answer: "We do not stock the vans on site, we use dealerships across the UK to supply them to you directly. You can test drive them at your local dealership. For most models we have extensive video reviews available and our team are here to assist with any questions you have."
            }
        ]
    },
    {
        id: "faq-2",
        title: "Ordering Your Van",
        description: "Explore the ordering process, from choosing your van to purchase.",
        items: [
            {
                question: "How do I buy / lease a new van?",
                answer: "Ordering your new van couldn’t be easier. As a paperless office you can order your van from your phone. Deposit payments are taken by card via phone or by bank transfer online, our order forms and most finance documents are e-signature."
            },
            {
                question: "How easy is it to order my new van?",
                answer: "Very easy, once you have spoken to our sales team and decided what van and finance is required, you will be emailed the finance application to complete, once approved then the order form. Both can be be complete electronically on your computer of even your phone."
            },
            {
                question: "How is my new van or pick-up truck delivered?",
                answer: "Our free delivery on all new vans is by driver. This means that our new vans come with delivery mileage only. We offer deliver on used vans; costs depend on your location to Bristol. Again, this service is for driven delivery, ask our sales team for an estimate."
            },
            {
                question: "Is my mileage relevant to the van finance?",
                answer: "If you have taken your van on a lease agreement or hire purchase with a balloon, the likelihood is that yes, your mileage is important. Your estimate mileage will have been used to calculate your payments based on the estimate final value of the van at the end of the lease."
            },
            {
                question: "My finance comes to an end very soon, what do I do?",
                answer: "Get in touch with our sales team. Whether you bought your current van from us or another dealer, we can help renew your finance agreement and get you on the road in another brand new van."
            },
            {
                question: "Where does my new van come from?",
                answer: "New vans are provided by our main dealer partners, anywhere in the UK."
            }
        ]
    },
    {
        id: "faq-3",
        title: "Part Exchange",
        description: "Discover how we evaluate your van for part exchanges.",
        items: [
            {
                question: "Do you take part exchange?",
                answer: "Yes, we do. Any van, any age, any mileage and any condition, we will consider your van in part exchange. We will settle any outstanding finance for you, and we can collect your part exchange if you are not local to us."
            },
            {
                question: "How do you value my van?",
                answer: "Based on information you give us we can value your van in minutes using CAP, the industry standard valuation system. We will need to know about your van, including vehicle registration, mileage, condition report, service history, etc. As we retail the majority of vans taken in part exchange our self, there is no “middle man”. This means you will get the best price from us."
            },
            {
                question: "I am not local, can I still part exchange?",
                answer: "Yes, you can! We can value your van without seeing it with our online appraisal form, and we can even collect it when delivering your new van."
            },
            {
                question: "What if I have finance outstanding?",
                answer: "We can take this into consideration and settle any existing finance for you, as part of the deal. If there is equity in your part exchange, we can move this on as deposit for the new van, or you can see it as cash back."
            }
        ]
    },
    {
        id: "faq-4",
        title: "General",
        description: "Have more questions? Find answers to more van-related enquiries here.",
        items: [
            {
                question: "Can I appeal the outcome from a vehicle related complaint?",
                answer: "If both parties cannot reach a satisfactory solution, any complaint should be referred to the following:\nTrading Standards Services\nPO Box 270\nGuildhall\nLondon\nEC2P 2EJ"
            },
            {
                question: "What happens if I’m not happy with my vehicle?",
                answer: "We are here to work with you. If for any reason you are not happy with a van purchased from us, please let us know. Customer satisfaction is important to us, and we always do our best for our customers."
            },
            {
                question: "Will I have to pass a credit check to finance a van?",
                answer: "Yes, you will need to pass a credit check to be approved by our finance providers. We have a selection of finance providers in order to have a lender suitable for your credit profile."
            }
        ]
    }
];
