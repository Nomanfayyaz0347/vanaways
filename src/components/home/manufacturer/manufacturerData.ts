export interface Manufacturer {
    name: string;
    href: string;
    image: string;
    modelsCount: string;
}

export const manufacturersData: Manufacturer[] = [
    { name: 'Citroën', href: '/vans/citroen', image: '/themes/vanaways/img/manufacturer/citroen.webp', modelsCount: '4 Models' },
    { name: 'Fiat', href: '/vans/fiat', image: '/themes/vanaways/img/manufacturer/fiat.webp', modelsCount: '3 Models' },
    { name: 'Ford', href: '/vans/ford', image: '/themes/vanaways/img/manufacturer/ford.webp', modelsCount: '5 Models' },
    { name: 'Maxus', href: '/vans/maxus', image: '/themes/vanaways/img/manufacturer/maxus.webp', modelsCount: '7 Models' },
    { name: 'Mercedes-Benz', href: '/vans/mercedes-benz', image: '/themes/vanaways/img/manufacturer/mercedes-benz.webp', modelsCount: '3 Models' },
    { name: 'Nissan', href: '/vans/nissan', image: '/themes/vanaways/img/manufacturer/nissan.webp', modelsCount: '3 Models' },
    { name: 'Peugeot', href: '/vans/peugeot', image: '/themes/vanaways/img/manufacturer/peugeot.webp', modelsCount: '3 Models' },
    { name: 'Renault', href: '/vans/renault', image: '/themes/vanaways/img/manufacturer/renault.webp', modelsCount: '3 Models' },
    { name: 'Toyota', href: '/vans/toyota', image: '/themes/vanaways/img/manufacturer/toyota.webp', modelsCount: '5 Models' },
];
