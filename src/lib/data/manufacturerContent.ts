import { getCloudinaryUrl } from '@/lib/cloudinary';

export interface ManufacturerContent {
    title: string;
    description: string;
    logo: string; // Path to SVG, e.g., '/themes/vanaways/img/manufacturer/nissan.svg#nissan'
}

export const MANUFACTURER_CONTENT: Record<string, ManufacturerContent> = {
    'citroen': {
        title: 'Citroën Van Deals',
        description: 'At Vanaways, we offer a diverse range of Citroën vans, celebrated for their reliability, efficiency, and innovative design. Citroën vans are engineered to provide exceptional performance and fuel economy, making them ideal for both commercial and personal use. With spacious cargo areas, advanced safety features, and versatile configurations, Citroën vans offer the perfect blend of practicality and comfort. Experience the dependability and advanced technology of Citroën vans at Vanaways, where quality and performance meet your transport needs.',
        logo: getCloudinaryUrl('/themes/vanaways/img/manufacturer/citroën.svg#citroen')
    },
    'fiat': {
        title: 'Fiat Van Deals',
        description: 'At Vanaways, we offer a diverse range of Fiat vans, celebrated for their reliability, efficiency, and innovative design. Fiat vans are engineered to provide exceptional performance and fuel economy, making them ideal for both commercial and personal use. With spacious cargo areas, advanced safety features, and versatile configurations, Fiat vans offer the perfect blend of practicality and comfort. Experience the dependability and advanced technology of Fiat vans at Vanaways, where quality and performance meet your transport needs.',
        logo: getCloudinaryUrl('/themes/vanaways/img/manufacturer/fiat.svg#fiat')
    },
    'ford': {
        title: 'Ford Van Deals',
        description: 'At Vanaways, we offer a diverse range of Ford vans, celebrated for their reliability, efficiency, and innovative design. Ford vans are engineered to provide exceptional performance and fuel economy, making them ideal for both commercial and personal use. With spacious cargo areas, advanced safety features, and versatile configurations, Ford vans offer the perfect blend of practicality and comfort. Experience the dependability and advanced technology of Ford vans at Vanaways, where quality and performance meet your transport needs.',
        logo: getCloudinaryUrl('/themes/vanaways/img/manufacturer/ford.svg#ford')
    },
    'iveco': {
        title: 'Iveco Van Deals',
        description: 'At Vanaways, we offer a diverse range of Iveco vans, celebrated for their reliability, efficiency, and innovative design. Iveco vans are engineered to provide exceptional performance and fuel economy, making them ideal for both commercial and personal use. With spacious cargo areas, advanced safety features, and versatile configurations, Iveco vans offer the perfect blend of practicality and comfort. Experience the dependability and advanced technology of Iveco vans at Vanaways, where quality and performance meet your transport needs.',
        logo: getCloudinaryUrl('/themes/vanaways/img/manufacturer/iveco.svg#iveco')
    },
    'maxus': {
        title: 'Maxus Van Deals',
        description: 'At Vanaways, we offer a diverse range of Maxus vans, celebrated for their reliability, efficiency, and innovative design. Maxus vans are engineered to provide exceptional performance and fuel economy, making them ideal for both commercial and personal use. With spacious cargo areas, advanced safety features, and versatile configurations, Maxus vans offer the perfect blend of practicality and comfort. Experience the dependability and advanced technology of Maxus vans at Vanaways, where quality and performance meet your transport needs.',
        logo: getCloudinaryUrl('/themes/vanaways/img/manufacturer/maxus.svg#maxus')
    },
    'mercedes-benz': {
        title: 'Mercedes-Benz Van Deals',
        description: 'At Vanaways, we offer a diverse range of Mercedes-Benz vans, celebrated for their reliability, efficiency, and innovative design. Mercedes-Benz vans are engineered to provide exceptional performance and fuel economy, making them ideal for both commercial and personal use. With spacious cargo areas, advanced safety features, and versatile configurations, Mercedes-Benz vans offer the perfect blend of practicality and comfort. Experience the dependability and advanced technology of Mercedes-Benz vans at Vanaways, where quality and performance meet your transport needs.',
        logo: getCloudinaryUrl('/themes/vanaways/img/manufacturer/mercedes-benz.svg#mercedes-benz')
    },
    'nissan': {
        title: 'Nissan Van Deals',
        description: 'At Vanaways, we offer a diverse range of Nissan vans, celebrated for their reliability, efficiency, and innovative design. Nissan vans are engineered to provide exceptional performance and fuel economy, making them ideal for both commercial and personal use. With spacious cargo areas, advanced safety features, and versatile configurations, Nissan vans offer the perfect blend of practicality and comfort. Experience the dependability and advanced technology of Nissan vans at Vanaways, where quality and performance meet your transport needs.',
        logo: getCloudinaryUrl('/themes/vanaways/img/manufacturer/nissan.svg#nissan')
    },
    'peugeot': {
        title: 'Peugeot Van Deals',
        description: 'At Vanaways, we offer a diverse range of Peugeot vans, celebrated for their reliability, efficiency, and innovative design. Peugeot vans are engineered to provide exceptional performance and fuel economy, making them ideal for both commercial and personal use. With spacious cargo areas, advanced safety features, and versatile configurations, Peugeot vans offer the perfect blend of practicality and comfort. Experience the dependability and advanced technology of Peugeot vans at Vanaways, where quality and performance meet your transport needs.',
        logo: getCloudinaryUrl('/themes/vanaways/img/manufacturer/peugeot.svg#peugeot')
    },
    'renault': {
        title: 'Renault Van Deals',
        description: 'At Vanaways, we offer a diverse range of Renault vans, celebrated for their reliability, efficiency, and innovative design. Renault vans are engineered to provide exceptional performance and fuel economy, making them ideal for both commercial and personal use. With spacious cargo areas, advanced safety features, and versatile configurations, Renault vans offer the perfect blend of practicality and comfort. Experience the dependability and advanced technology of Renault vans at Vanaways, where quality and performance meet your transport needs.',
        logo: getCloudinaryUrl('/themes/vanaways/img/manufacturer/renault.svg#renault')
    },
    'toyota': {
        title: 'Toyota Van Deals',
        description: 'At Vanaways, we offer a diverse range of Toyota vans, celebrated for their reliability, efficiency, and innovative design. Toyota vans are engineered to provide exceptional performance and fuel economy, making them ideal for both commercial and personal use. With spacious cargo areas, advanced safety features, and versatile configurations, Toyota vans offer the perfect blend of practicality and comfort. Experience the dependability and advanced technology of Toyota vans at Vanaways, where quality and performance meet your transport needs.',
        logo: getCloudinaryUrl('/themes/vanaways/img/manufacturer/toyota.svg#toyota')
    },
    'vauxhall': {
        title: 'Vauxhall Van Deals',
        description: 'At Vanaways, we offer a diverse range of Vauxhall vans, celebrated for their reliability, efficiency, and innovative design. Vauxhall vans are engineered to provide exceptional performance and fuel economy, making them ideal for both commercial and personal use. With spacious cargo areas, advanced safety features, and versatile configurations, Vauxhall vans offer the perfect blend of practicality and comfort. Experience the dependability and advanced technology of Vauxhall vans at Vanaways, where quality and performance meet your transport needs.',
        logo: getCloudinaryUrl('/themes/vanaways/img/manufacturer/vauxhall.svg#vauxhall')
    },
    'volkswagen': {
        title: 'Volkswagen Van Deals',
        description: 'At Vanaways, we offer a diverse range of Volkswagen vans, celebrated for their reliability, efficiency, and innovative design. Volkswagen vans are engineered to provide exceptional performance and fuel economy, making them ideal for both commercial and personal use. With spacious cargo areas, advanced safety features, and versatile configurations, Volkswagen vans offer the perfect blend of practicality and comfort. Experience the dependability and advanced technology of Volkswagen vans at Vanaways, where quality and performance meet your transport needs.',
        logo: getCloudinaryUrl('/themes/vanaways/img/manufacturer/volkswagen.svg#volkswagen')
    }
};
