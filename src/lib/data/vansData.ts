import { getCloudinaryUrl } from '@/lib/cloudinary';
// Van Data extracted from HTML
// This file contains all van listings with complete details

export interface VanData {
    id: number
    name: string
    slug: string
    manufacturer: {
        name: string
        slug: string
    }
    model: string
    variant: string
    monthlyPrice: number
    image: string
    highlight: string
    badges: {
        primary?: string
        secondary?: string
    }
    features: {
        transmission: string
        fuelType: string
        bodyType: string
        loadHeight: string
        loadLength: string
    }
    url: string
    featuresList?: string[] // Optional list of specific features like 'Air conditioning', 'Bluetooth'
}

export const VANS_DATA: VanData[] = [
    {
        id: 1,
        name: 'Renault TRAFIC E-TECH LWB ELECTRIC',
        slug: 'trafic-e-tech-lwb-electric',
        manufacturer: {
            name: 'Renault',
            slug: 'renault'
        },
        model: 'TRAFIC E-TECH LWB ELECTRIC',
        variant: 'LL30 90kW 52kWh Advance Van Auto',
        monthlyPrice: 329,
        image: getCloudinaryUrl('/uploads/Renault Trafic Electric Van.jpg'),
        highlight: 'Electric Van',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Automatic',
            fuelType: 'Electric',
            bodyType: 'Panel Van Medium',
            loadHeight: '1387mm',
            loadLength: '2937mm'
        },
        url: '/vans/renault/trafic/trafic-e-tech-lwb-electric/ll30-90kw-52kwh-advance-van-auto-2024'
    },
    {
        id: 2,
        name: 'Mercedes-Benz Vito L2 Diesel RWD',
        slug: 'vito-l2-diesel-rwd',
        manufacturer: {
            name: 'Mercedes-Benz',
            slug: 'mercedes-benz'
        },
        model: 'Vito L2 Diesel RWD',
        variant: '114CDI Pro Van',
        monthlyPrice: 269,
        image: getCloudinaryUrl('/uploads/MERCEDES-BENZ VITO L2.jpg'),
        highlight: 'LWB Van',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Manual',
            fuelType: 'Diesel',
            bodyType: 'Panel Van Medium',
            loadHeight: '1392mm',
            loadLength: '2461mm'
        },
        url: '/vans/mercedes-benz/vito/vito-l2-diesel-rwd/114cdi-pro-van-2025'
    },
    {
        id: 3,
        name: 'Mercedes-Benz Vito L2 Diesel RWD',
        slug: 'vito-l2-diesel-rwd-auto',
        manufacturer: {
            name: 'Mercedes-Benz',
            slug: 'mercedes-benz'
        },
        model: 'Vito L2 Diesel RWD',
        variant: '114CDI Pro Van 9G-Tronic',
        monthlyPrice: 289,
        image: getCloudinaryUrl('/uploads/MERCEDES-BENZ VITO L2 DIESEL .jpg'),
        highlight: 'Automatic Gearbox',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Automatic',
            fuelType: 'Diesel',
            bodyType: 'Panel Van Medium',
            loadHeight: '1392mm',
            loadLength: '2461mm'
        },
        url: '/vans/mercedes-benz/vito/vito-l2-diesel-rwd/114cdi-pro-van-9g-tronic-2025'
    },
    {
        id: 4,
        name: 'Renault TRAFIC E-TECH SWB ELECTRIC',
        slug: 'trafic-e-tech-swb-electric',
        manufacturer: {
            name: 'Renault',
            slug: 'renault'
        },
        model: 'TRAFIC E-TECH SWB ELECTRIC',
        variant: 'SL30 90kW 52kWh Advance Van Auto',
        monthlyPrice: 319,
        image: getCloudinaryUrl('/uploads/Renault Trafic Electric Van SWB.jpg'),
        highlight: 'Electric Van',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Automatic',
            fuelType: 'Electric',
            bodyType: 'Panel Van Medium',
            loadHeight: '1387mm',
            loadLength: '2537mm'
        },
        url: '/vans/renault/trafic/trafic-e-tech-swb-electric/sl30-90kw-52kwh-advance-van-auto-2024'
    },
    {
        id: 5,
        name: 'Maxus eDeliver 7 L1 Electric',
        slug: 'e-deliver-7-l1-electric',
        manufacturer: {
            name: 'Maxus',
            slug: 'maxus'
        },
        model: 'eDeliver 7 L1 Electric',
        variant: '150kW H1 Van 77kWh Auto',
        monthlyPrice: 209,
        image: getCloudinaryUrl('/uploads/New Maxus Deliver 7.jpg'),
        highlight: 'Electric Van',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Automatic',
            fuelType: 'Electric',
            bodyType: 'Panel Van Medium',
            loadHeight: '1328mm',
            loadLength: '2547mm'
        },
        url: '/vans/maxus/deliver-7/e-deliver-7-l1-electric/150kw-h1-van-77kwh-auto-2024'
    },
    {
        id: 6,
        name: 'Mercedes-Benz Vito L3 Diesel RWD',
        slug: 'vito-l3-diesel-rwd',
        manufacturer: {
            name: 'Mercedes-Benz',
            slug: 'mercedes-benz'
        },
        model: 'Vito L3 Diesel RWD',
        variant: '114CDI Pro Van',
        monthlyPrice: 279,
        image: getCloudinaryUrl('/uploads/MERCEDES-BENZ VITO L3.jpg'),
        highlight: 'LWB Van',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Manual',
            fuelType: 'Diesel',
            bodyType: 'Panel Van Medium',
            loadHeight: '1391mm',
            loadLength: '2691mm'
        },
        url: '/vans/mercedes-benz/vito/vito-l3-diesel-rwd/114cdi-pro-van-2025'
    },
    {
        id: 7,
        name: 'Ford Transit Custom 280 L1 Diesel FWD',
        slug: 'transit-custom-280-l1-leader',
        manufacturer: {
            name: 'Ford',
            slug: 'ford'
        },
        model: 'Transit Custom 280 L1 Diesel FWD',
        variant: '2.0 EcoBlue 110ps H1 Van Leader',
        monthlyPrice: 249,
        image: getCloudinaryUrl('/uploads/IMG_64558-large.jpg'),
        highlight: 'Choice of Colours',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Manual',
            fuelType: 'Diesel',
            bodyType: 'Panel Van Medium',
            loadHeight: '1322mm',
            loadLength: '2602mm'
        },
        url: '/vans/ford/transit-custom/transit-custom-280-l1-diesel-fwd/20-ecoblue-110ps-h1-van-leader-20245'
    },
    {
        id: 8,
        name: 'Ford Transit Custom 280 L1 Diesel FWD',
        slug: 'transit-custom-280-l1-limited',
        manufacturer: {
            name: 'Ford',
            slug: 'ford'
        },
        model: 'Transit Custom 280 L1 Diesel FWD',
        variant: '2.0 EcoBlue 136ps H1 Van Limited',
        monthlyPrice: 289,
        image: getCloudinaryUrl('/uploads/IMG_64558-large.jpg'),
        highlight: 'Choice of Colours',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Manual',
            fuelType: 'Diesel',
            bodyType: 'Panel Van Medium',
            loadHeight: '1322mm',
            loadLength: '2602mm'
        },
        url: '/vans/ford/transit-custom/transit-custom-280-l1-diesel-fwd/20-ecoblue-136ps-h1-van-limited-20245'
    },
    {
        id: 9,
        name: 'Ford Transit Custom 280 L1 Diesel FWD',
        slug: 'transit-custom-280-l1-limited-auto',
        manufacturer: {
            name: 'Ford',
            slug: 'ford'
        },
        model: 'Transit Custom 280 L1 Diesel FWD',
        variant: '2.0 EcoBlue 136ps H1 Van Limited Auto',
        monthlyPrice: 299,
        image: getCloudinaryUrl('/uploads/IMG_64558-large.jpg'),
        highlight: 'Choice of Colours',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Automatic',
            fuelType: 'Diesel',
            bodyType: 'Panel Van Medium',
            loadHeight: '1322mm',
            loadLength: '2602mm'
        },
        url: '/vans/ford/transit-custom/transit-custom-280-l1-diesel-fwd/20-ecoblue-136ps-h1-van-limited-auto-20245'
    },
    {
        id: 10,
        name: 'Ford Transit Custom 280 L2 Diesel FWD',
        slug: 'transit-custom-280-l2-limited',
        manufacturer: {
            name: 'Ford',
            slug: 'ford'
        },
        model: 'Transit Custom 280 L2 Diesel FWD',
        variant: '2.0 EcoBlue 136ps H1 Van Limited',
        monthlyPrice: 299,
        image: getCloudinaryUrl('/uploads/New Ford Custom L2.jpg'),
        highlight: 'Choice of Colours',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Manual',
            fuelType: 'Diesel',
            bodyType: 'Panel Van Medium',
            loadHeight: '1322mm',
            loadLength: '3002mm'
        },
        url: '/vans/ford/transit-custom/transit-custom-280-l2-diesel-fwd/20-ecoblue-136ps-h1-van-limited-20245'
    },
    {
        id: 11,
        name: 'Volkswagen Transporter T26 SWB Diesel',
        slug: 'transporter-t26-swb-diesel',
        manufacturer: {
            name: 'Volkswagen',
            slug: 'volkswagen'
        },
        model: 'Transporter T26 SWB Diesel',
        variant: 'Commerce Plus Panel Van',
        monthlyPrice: 279,
        image: getCloudinaryUrl('/uploads/New Volkswagen Transporter 2025 v13.jpg'),
        highlight: 'Choice of Colours',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Manual',
            fuelType: 'Diesel',
            bodyType: 'Panel Van Medium',
            loadHeight: '1410mm',
            loadLength: '2572mm'
        },
        url: '/vans/volkswagen/transporter/transporter-t26-swb-diesel/20-tdi-90-startline-van-2024'
    },
    {
        id: 12,
        name: 'Ford Transit Custom 280 L2 Diesel FWD',
        slug: 'transit-custom-280-l2-limited-auto',
        manufacturer: {
            name: 'Ford',
            slug: 'ford'
        },
        model: 'Transit Custom 280 L2 Diesel FWD',
        variant: '2.0 EcoBlue 136ps H1 Van Limited Auto',
        monthlyPrice: 309,
        image: getCloudinaryUrl('/uploads/New Ford Custom L2.jpg'),
        highlight: 'Choice of Colours',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Automatic',
            fuelType: 'Diesel',
            bodyType: 'Panel Van Medium',
            loadHeight: '1322mm',
            loadLength: '3002mm'
        },
        url: '/vans/ford/transit-custom/transit-custom-280-l2-diesel-fwd/20-ecoblue-136ps-h1-van-limited-auto-20245'
    },
    {
        id: 13,
        name: 'Volkswagen Transporter T30 LWB Diesel',
        slug: 'transporter-t30-lwb-diesel-startline',
        manufacturer: {
            name: 'Volkswagen',
            slug: 'volkswagen'
        },
        model: 'Transporter T30 LWB Diesel',
        variant: 'Commerce Plus Panel Van',
        monthlyPrice: 289,
        image: getCloudinaryUrl('/uploads/New Volkswagen Transporter 2025 v133.jpg'),
        highlight: 'Choice of Colours',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Manual',
            fuelType: 'Diesel',
            bodyType: 'Panel Van Medium',
            loadHeight: '1410mm',
            loadLength: '2975mm'
        },
        url: '/vans/volkswagen/transporter/transporter-t30-lwb-diesel/20-tdi-110-startline-van-2024'
    },
    {
        id: 14,
        name: 'Ford Transit Custom 300 L1 Diesel FWD',
        slug: 'transit-custom-300-l1-red-line',
        manufacturer: {
            name: 'Ford',
            slug: 'ford'
        },
        model: 'Transit Custom 300 L1 Diesel FWD',
        variant: 'Red Line Edition',
        monthlyPrice: 350,
        image: getCloudinaryUrl('/uploads/New Ford Custom Red Line Edition Manual.png'),
        highlight: 'Choice of Colours',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Manual',
            fuelType: 'Diesel',
            bodyType: 'Panel Van Medium',
            loadHeight: '1322mm',
            loadLength: '2602mm'
        },
        url: '/vans/ford/transit-custom/transit-custom-300-l1-diesel-fwd/20-ecoblue-136ps-h1-van-limited-20245'
    },
    {
        id: 15,
        name: 'Volkswagen Transporter T30 LWB Diesel',
        slug: 'transporter-t30-lwb-diesel-highline',
        manufacturer: {
            name: 'Volkswagen',
            slug: 'volkswagen'
        },
        model: 'Transporter T30 LWB Diesel',
        variant: 'Commerce Panel Van',
        monthlyPrice: 279,
        image: getCloudinaryUrl('/uploads/New Volkswagen Transporter 2025 v133.jpg'),
        highlight: 'Choice of Colours',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Manual',
            fuelType: 'Diesel',
            bodyType: 'Panel Van Medium',
            loadHeight: '1410mm',
            loadLength: '2975mm'
        },
        url: '/vans/volkswagen/transporter/transporter-t30-lwb-diesel/20-tdi-110-highline-van-2024'
    },
    {
        id: 16,
        name: 'Ford Transit Custom 300 L1 Diesel FWD',
        slug: 'transit-custom-300-l1-red-line-auto',
        manufacturer: {
            name: 'Ford',
            slug: 'ford'
        },
        model: 'Transit Custom 300 L1 Diesel FWD',
        variant: 'Red Line Edition Auto',
        monthlyPrice: 350,
        image: getCloudinaryUrl('/uploads/New Ford Custom Red Line Edition.png'),
        highlight: 'Choice of Colours',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Automatic',
            fuelType: 'Diesel',
            bodyType: 'Panel Van Medium',
            loadHeight: '1322mm',
            loadLength: '2602mm'
        },
        url: '/vans/ford/transit-custom/transit-custom-300-l1-diesel-fwd/20-ecoblue-136ps-h1-van-limited-auto-20245'
    },
    {
        id: 17,
        name: 'Vauxhall Vivaro Diesel',
        slug: 'vivaro-diesel-prime',
        manufacturer: {
            name: 'Vauxhall',
            slug: 'vauxhall'
        },
        model: 'Vivaro Diesel',
        variant: 'Prime H1 Van',
        monthlyPrice: 219,
        image: getCloudinaryUrl('/uploads/New Vauxhall Vivaro Van.jpg'),
        highlight: '3 Years Warranty & Breakdown Cover',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Manual',
            fuelType: 'Diesel',
            bodyType: 'Panel Van Medium',
            loadHeight: '1397mm',
            loadLength: '2512mm'
        },
        url: '/vans/vauxhall/vivaro/vivaro-diesel/20-turbo-d-145-prime-h1-van-2025'
    },
    {
        id: 18,
        name: 'Renault TRAFIC LWB DIESEL',
        slug: 'trafic-lwb-diesel-advance',
        manufacturer: {
            name: 'Renault',
            slug: 'renault'
        },
        model: 'TRAFIC LWB DIESEL',
        variant: '130 Advance',
        monthlyPrice: 249,
        image: getCloudinaryUrl('/uploads/RENAULT TRAFIC LWB DIESEL LL30 Blue dCi 130 Advance.jpg'),
        highlight: 'LWB Van',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Manual',
            fuelType: 'Diesel',
            bodyType: 'Panel Van Medium',
            loadHeight: '1387mm',
            loadLength: '2937mm'
        },
        url: '/vans/renault/trafic/trafic-lwb-diesel/ll30-blue-dci-130-advance-safety-van-2026'
    },
    {
        id: 19,
        name: 'Vauxhall Vivaro Diesel',
        slug: 'vivaro-diesel-pro',
        manufacturer: {
            name: 'Vauxhall',
            slug: 'vauxhall'
        },
        model: 'Vivaro Diesel',
        variant: 'Pro H1 Van',
        monthlyPrice: 229,
        image: getCloudinaryUrl('/uploads/New Vauxhall Vivaro Van.jpg'),
        highlight: '3 Years Warranty & Breakdown Cover',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Manual',
            fuelType: 'Diesel',
            bodyType: 'Panel Van Medium',
            loadHeight: '1397mm',
            loadLength: '2512mm'
        },
        url: '/vans/vauxhall/vivaro/vivaro-diesel/20-turbo-d-145-pro-h1-van-2025'
    },
    {
        id: 20,
        name: 'Renault TRAFIC LWB DIESEL',
        slug: 'trafic-lwb-diesel-extra',
        manufacturer: {
            name: 'Renault',
            slug: 'renault'
        },
        model: 'TRAFIC LWB DIESEL',
        variant: 'H1 Extra Van',
        monthlyPrice: 259,
        image: getCloudinaryUrl('/uploads/RENAULT TRAFIC LWB DIESEL LL30 Blue dCi 130 Advance.jpg'),
        highlight: 'High Spec Van',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Manual',
            fuelType: 'Diesel',
            bodyType: 'Panel Van Medium',
            loadHeight: '1387mm',
            loadLength: '2937mm'
        },
        url: '/vans/renault/trafic/trafic-lwb-diesel/ll30-blue-dci-130-extra-safety-van-2026'
    },
    {
        id: 21,
        name: 'Vauxhall Vivaro Electric',
        slug: 'vivaro-electric-prime',
        manufacturer: {
            name: 'Vauxhall',
            slug: 'vauxhall'
        },
        model: 'Vivaro Electric',
        variant: '100kW 75kWh Prime H1 Van Auto',
        monthlyPrice: 309,
        image: getCloudinaryUrl('/uploads/New Vauxhall Vivaro Electric Van.jpg'),
        highlight: 'Electric Van',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Automatic',
            fuelType: 'Electric',
            bodyType: 'Panel Van Medium',
            loadHeight: '1397mm',
            loadLength: '2512mm'
        },
        url: '/vans/vauxhall/vivaro/vivaro-electric/100kw-75kwh-prime-h1-van-auto-2025'
    },
    {
        id: 22,
        name: 'Renault TRAFIC LWB DIESEL',
        slug: 'trafic-lwb-diesel-extra-sport',
        manufacturer: {
            name: 'Renault',
            slug: 'renault'
        },
        model: 'TRAFIC LWB DIESEL',
        variant: 'H1 Extra Sport Van',
        monthlyPrice: 259,
        image: getCloudinaryUrl('/uploads/New Renault Trafic Sport Van.jpg'),
        highlight: '3 Years Warranty & Breakdown Cover',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Manual',
            fuelType: 'Diesel',
            bodyType: 'Panel Van Medium',
            loadHeight: '1387mm',
            loadLength: '2937mm'
        },
        url: '/vans/renault/trafic/trafic-lwb-diesel/ll30-blue-dci-150-extra-sport-safety-van-2026'
    },
    {
        id: 23,
        name: 'Vauxhall Vivaro XL Diesel',
        slug: 'vivaro-xl-diesel-pro',
        manufacturer: {
            name: 'Vauxhall',
            slug: 'vauxhall'
        },
        model: 'Vivaro XL Diesel',
        variant: 'Pro H1 Van',
        monthlyPrice: 229,
        image: getCloudinaryUrl('/uploads/New Vauxhall Vivaro  L2 Van.jpg'),
        highlight: '3 Years Warranty & Breakdown Cover',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Manual',
            fuelType: 'Diesel',
            bodyType: 'Panel Van Medium',
            loadHeight: '1397mm',
            loadLength: '2862mm'
        },
        url: '/vans/vauxhall/vivaro/vivaro-xl-diesel/15-turbo-d-120-pro-h1-van-2025'
    },
    {
        id: 24,
        name: 'Renault TRAFIC SWB DIESEL',
        slug: 'trafic-swb-diesel-advance',
        manufacturer: {
            name: 'Renault',
            slug: 'renault'
        },
        model: 'TRAFIC SWB DIESEL',
        variant: 'H1 Advance Van',
        monthlyPrice: 229,
        image: getCloudinaryUrl('/uploads/RENAULT TRAFIC SWB DIESEL SL30 Blue dCi 130 Advance.jpg'),
        highlight: '3 Years Warranty & Breakdown Cover',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Manual',
            fuelType: 'Diesel',
            bodyType: 'Panel Van Medium',
            loadHeight: '1387mm',
            loadLength: '2537mm'
        },
        url: '/vans/renault/trafic/trafic-swb-diesel/sl30-blue-dci-130-advance-safety-van-2026'
    },
    {
        id: 25,
        name: 'Toyota Proace Medium Electric',
        slug: 'proace-medium-electric-icon',
        manufacturer: {
            name: 'Toyota',
            slug: 'toyota'
        },
        model: 'Proace Medium Electric',
        variant: '100kW Icon 75kWh Van Auto',
        monthlyPrice: 301,
        image: getCloudinaryUrl('/uploads/New Toyota Proace Electric Van.jpg'),
        highlight: 'Electric Van',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Automatic',
            fuelType: 'Electric',
            bodyType: 'Panel Van Medium',
            loadHeight: '1397mm',
            loadLength: '2512mm'
        },
        url: '/vans/toyota/proace/proace-medium-electric/100kw-icon-75kwh-van-auto-2023'
    },
    {
        id: 26,
        name: 'Renault TRAFIC SWB DIESEL',
        slug: 'trafic-swb-diesel-extra',
        manufacturer: {
            name: 'Renault',
            slug: 'renault'
        },
        model: 'TRAFIC SWB DIESEL',
        variant: 'H1 Extra Van',
        monthlyPrice: 239,
        image: getCloudinaryUrl('/uploads/RENAULT TRAFIC SWB DIESEL SL30 Blue dCi 130 Advance.jpg'),
        highlight: '3 Years Warranty & Breakdown Cover',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Manual',
            fuelType: 'Diesel',
            bodyType: 'Panel Van Medium',
            loadHeight: '1387mm',
            loadLength: '2537mm'
        },
        url: '/vans/renault/trafic/trafic-swb-diesel/sl30-blue-dci-130-extra-safety-van-2026'
    },
    {
        id: 27,
        name: 'Renault TRAFIC SWB DIESEL',
        slug: 'trafic-swb-diesel-extra-sport',
        manufacturer: {
            name: 'Renault',
            slug: 'renault'
        },
        model: 'TRAFIC SWB DIESEL',
        variant: 'H1 Extra Sport Van',
        monthlyPrice: 249,
        image: getCloudinaryUrl('/uploads/RENAULT TRAFIC SWB DIESEL SL30 Blue dCi 150 Extra Sport.jpg'),
        highlight: '3 Years Warranty & Breakdown Cover',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Manual',
            fuelType: 'Diesel',
            bodyType: 'Panel Van Medium',
            loadHeight: '1387mm',
            loadLength: '2537mm'
        },
        url: '/vans/renault/trafic/trafic-swb-diesel/sl30-blue-dci-150-extra-sport-safety-van-2024'
    },
    {
        id: 28,
        name: 'Fiat e-Scudo L1',
        slug: 'e-scudo-l1-primo',
        manufacturer: {
            name: 'Fiat',
            slug: 'fiat'
        },
        model: 'e-Scudo L1',
        variant: '100kW 75kWh Primo Van Auto',
        monthlyPrice: 309,
        image: getCloudinaryUrl('/uploads/New Fiat Scudo L1 Electric Van.jpg'),
        highlight: 'Electric Van',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Automatic',
            fuelType: 'Electric',
            bodyType: 'Panel Van Medium',
            loadHeight: '1397mm',
            loadLength: '2512mm'
        },
        url: '/vans/fiat/scudo/e-scudo-l1/100kw-75kwh-primo-van-auto-2024'
    },
    {
        id: 29,
        name: 'Fiat Scudo L1 Diesel',
        slug: 'scudo-l1-diesel',
        manufacturer: {
            name: 'Fiat',
            slug: 'fiat'
        },
        model: 'Scudo L1 Diesel',
        variant: '1.5 Multijet 120 Van',
        monthlyPrice: 219,
        image: getCloudinaryUrl('/uploads/New Fiat Scudo Van 2025 v13.jpg'),
        highlight: '3 Years Warranty & Breakdown Cover',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Manual',
            fuelType: 'Diesel',
            bodyType: 'Panel Van Medium',
            loadHeight: '1397mm',
            loadLength: '2512mm'
        },
        url: '/vans/fiat/scudo/scudo-l1-diesel/15-multijet-120-van-2024'
    },
    {
        id: 30,
        name: 'Fiat Scudo L1 Diesel',
        slug: 'scudo-l1-diesel-primo',
        manufacturer: {
            name: 'Fiat',
            slug: 'fiat'
        },
        model: 'Scudo L1 Diesel',
        variant: 'Hi Primo Van',
        monthlyPrice: 219,
        image: getCloudinaryUrl('/uploads/New Fiat Scudo Van 2025 v13.jpg'),
        highlight: 'SWB Van',
        badges: {
            primary: 'Special Offer',
            secondary: 'Fast Delivery'
        },
        features: {
            transmission: 'Manual',
            fuelType: 'Diesel',
            bodyType: 'Panel Van Medium',
            loadHeight: '1397mm',
            loadLength: '2512mm'
        },
        url: '/vans/fiat/scudo/scudo-l1-diesel/15-multijet-120-primo-van-2024'
    },
    {
        id: 31,
        name: 'Nissan Interstar',
        slug: 'nissan-interstar',
        manufacturer: { name: 'Nissan', slug: 'nissan' },
        model: 'Interstar',
        variant: 'Panel Van',
        monthlyPrice: 222,
        image: getCloudinaryUrl('/uploads/New Nissan Interstar Panel Van-image(1472x1000-crop).jpg'),
        highlight: 'Versatile Large Van',
        badges: { primary: 'Best Seller', secondary: 'In Stock' },
        features: { transmission: 'Manual', fuelType: 'Diesel', bodyType: 'Large Van', loadHeight: '1800mm', loadLength: '3000mm' },
        featuresList: ['Air conditioning', 'Cruise control', 'Heated windows', '7" touch screen', 'Android Auto', 'Apple Carplay', 'Bluetooth', 'Rear parking sensor'],
        url: '/vans/nissan/interstar'
    },
    {
        id: 32,
        name: 'Nissan Primastar',
        slug: 'nissan-primastar',
        manufacturer: { name: 'Nissan', slug: 'nissan' },
        model: 'Primastar',
        variant: 'Panel Van',
        monthlyPrice: 229,
        image: getCloudinaryUrl('/uploads/NISSAN PRIMASTAR 30 L1-image(1472x1000-crop).jpg'),
        highlight: 'Medium Van',
        badges: { primary: 'Special Offer', secondary: 'Fast Delivery' },
        features: { transmission: 'Manual', fuelType: 'Diesel', bodyType: 'Medium Van', loadHeight: '1400mm', loadLength: '2500mm' },
        featuresList: ['Air conditioning', 'Cruise control', 'Heated windows', '7" touch screen', 'Android Auto', 'Apple Carplay', 'Bluetooth', 'Rear parking sensor'],
        url: '/vans/nissan/primastar'
    },
    {
        id: 33,
        name: 'Nissan Townstar',
        slug: 'nissan-townstar',
        manufacturer: { name: 'Nissan', slug: 'nissan' },
        model: 'Townstar',
        variant: 'Panel Van',
        monthlyPrice: 169,
        image: getCloudinaryUrl('/uploads/New Nissan Townstar-image(1472x1000-crop).jpg'),
        highlight: 'Compact Van',
        badges: { primary: 'City Friendly', secondary: 'Efficient' },
        features: { transmission: 'Manual', fuelType: 'Petrol', bodyType: 'Small Van', loadHeight: '1200mm', loadLength: '1800mm' },
        featuresList: ['Air conditioning', 'Cruise control', 'Heated windows', '7" touch screen', 'Android Auto', 'Apple Carplay', 'Bluetooth', 'Rear parking sensor'],
        url: '/vans/nissan/townstar'
    },
    {
        id: 34,
        name: 'Citroen Berlingo',
        slug: 'berlingo',
        manufacturer: { name: 'Citroën', slug: 'citroen' },
        model: 'Berlingo',
        variant: 'Panel Van',
        monthlyPrice: 199,
        image: getCloudinaryUrl('/uploads/New%20Shape%20Citroen%20Berlingo%20Van%20M.jpg'),
        highlight: 'Small Van',
        badges: { primary: 'Value', secondary: 'Stock' },
        features: { transmission: 'Manual', fuelType: 'Diesel', bodyType: 'Small Van', loadHeight: '1200mm', loadLength: '1800mm' },
        url: '/vans/citroen/berlingo'
    },
    {
        id: 35,
        name: 'Peugeot Partner',
        slug: 'partner',
        manufacturer: { name: 'Peugeot', slug: 'peugeot' },
        model: 'Partner',
        variant: 'Panel Van',
        monthlyPrice: 209,
        image: getCloudinaryUrl('/themes/vanaways/img/placeholder.png'),
        highlight: 'Partner Van',
        badges: { primary: 'Reliable', secondary: 'Stock' },
        features: { transmission: 'Manual', fuelType: 'Diesel', bodyType: 'Small Van', loadHeight: '1200mm', loadLength: '1800mm' },
        url: '/vans/peugeot/partner'
    },
    {
        id: 36,
        name: 'Iveco Daily',
        slug: 'daily',
        manufacturer: { name: 'Iveco', slug: 'iveco' },
        model: 'Daily',
        variant: 'Large Van',
        monthlyPrice: 329,
        image: getCloudinaryUrl('/themes/vanaways/img/placeholder.png'),
        highlight: 'Heavy Duty',
        badges: { primary: 'Tough', secondary: 'Stock' },
        features: { transmission: 'Manual', fuelType: 'Diesel', bodyType: 'Large Van', loadHeight: '1900mm', loadLength: '3500mm' },
        url: '/vans/iveco/daily'
    },
    {
        id: 39,
        name: 'Citroën Dispatch',
        slug: 'dispatch',
        manufacturer: { name: 'Citroën', slug: 'citroen' },
        model: 'Dispatch',
        variant: 'M Diesel Enterprise',
        monthlyPrice: 219,
        image: getCloudinaryUrl('/uploads/New%20Citroen%20Dispatch%20Panel%20Van.jpg'),
        highlight: 'Medium Van',
        badges: { primary: 'Special Offer', secondary: 'Fast Delivery' },
        features: { transmission: 'Manual', fuelType: 'Diesel', bodyType: 'Panel Van Medium', loadHeight: '1397mm', loadLength: '2512mm' },
        url: '/vans/citroen/dispatch'
    },
    {
        id: 40,
        name: 'Citroën Relay',
        slug: 'relay',
        manufacturer: { name: 'Citroën', slug: 'citroen' },
        model: 'Relay',
        variant: '35 L3 Diesel Enterprise',
        monthlyPrice: 249,
        image: getCloudinaryUrl('/uploads/New%20Citroen%20Relay%20Panel%20Van.jpg'),
        highlight: 'Large Van',
        badges: { primary: 'Special Offer', secondary: 'Stock' },
        features: { transmission: 'Manual', fuelType: 'Diesel', bodyType: 'Panel Van Large', loadHeight: '1932mm', loadLength: '3705mm' },
        url: '/vans/citroen/relay'
    },
    {
        id: 37,
        name: 'Land Rover Defender',
        slug: 'defender',
        manufacturer: {
            name: 'Land Rover',
            slug: 'land-rover'
        },
        model: 'Defender',
        variant: '90 Hard Top',
        monthlyPrice: 362,
        image: getCloudinaryUrl('/uploads/Land%20Rover%20Defender%2090%20Diesel%20Auto.png'),
        highlight: 'Luxurious Workhorse',
        badges: {
            primary: 'Premium',
            secondary: 'In Stock'
        },
        features: {
            transmission: 'Automatic',
            fuelType: 'Diesel',
            bodyType: 'Commercial 4x4',
            loadHeight: '900mm',
            loadLength: '1030mm'
        },
        url: '/vans/land-rover/defender'
    },
    {
        id: 38,
        name: 'KIA PV5',
        slug: 'pv5',
        manufacturer: {
            name: 'KIA',
            slug: 'kia'
        },
        model: 'PV5',
        variant: 'Cargo Electric Auto',
        monthlyPrice: 153,
        image: getCloudinaryUrl('/uploads/KIA%20PV5%20CARGO%20ELECTRIC%20Auto.png'),
        highlight: 'Future of Logistics',
        badges: {
            primary: 'New Arrival',
            secondary: 'Electric'
        },
        features: {
            transmission: 'Automatic',
            fuelType: 'Electric',
            bodyType: 'Panel Van Medium',
            loadHeight: '1400mm',
            loadLength: '2400mm'
        },
        url: '/vans/kia/pv5'
    }
]

// Helper functions
export const getVansByManufacturer = (manufacturerSlug: string) => {
    return VANS_DATA.filter(van => van.manufacturer.slug === manufacturerSlug)
}

export const getVansByFuelType = (fuelType: string) => {
    return VANS_DATA.filter(van => van.features.fuelType === fuelType)
}

export const getVansByTransmission = (transmission: string) => {
    return VANS_DATA.filter(van => van.features.transmission === transmission)
}

export const getVansByPriceRange = (min: number, max: number) => {
    return VANS_DATA.filter(van => van.monthlyPrice >= min && van.monthlyPrice <= max)
}

export const getVanById = (id: number) => {
    return VANS_DATA.find(van => van.id === id)
}

export const getVanBySlug = (slug: string) => {
    return VANS_DATA.find(van => van.slug === slug)
}
