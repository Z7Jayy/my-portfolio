// src/data/services.ts
// Everything on the /services page lives here. To change a price, edit it below.

export const contact = {
    email: 'jrcodedd@gmail.com',
    instagram: 'https://www.instagram.com/jaecodedd',
};

export interface Service {
    title: string;
    summary: string;
    includes: string[];
    from: boolean; // true shows "From" above the price
    price: string;
    unit?: string;
    note?: string;
}

export const services: Service[] = [
    {
        title: 'Business websites',
        summary: 'A clean, fast site that shows people what you do and how to reach you.',
        includes: [
            'Up to 5 pages, designed around your brand',
            'Works properly on phones, tablets and desktop',
            'Contact form and basic Google search setup',
        ],
        from: true,
        price: '£600',
    },
    {
        title: 'Booking websites',
        summary: 'Customers pick a time, pay and get their emails without you chasing anyone.',
        includes: [
            'Live availability and online booking',
            'Card payments, in full or as a deposit',
            'Automatic emails and an admin area to manage it all',
        ],
        from: true,
        price: '£1,200',
    },
    {
        title: 'Online shops',
        summary: 'Sell physical or digital products from a store that looks like your brand.',
        includes: [
            'Product pages, basket and secure Stripe checkout',
            'Dashboard for products, orders and promo codes',
            'Digital downloads delivered by email',
        ],
        from: true,
        price: '£1,500',
    },
    {
        title: 'Mobile apps',
        summary: 'One app for iPhone and Android, taken from your idea to a working product.',
        includes: [
            'Design and build of a focused first version',
            'Accounts, notifications and cloud data',
            'Help preparing your App Store and Google Play submissions',
        ],
        from: true,
        price: '£3,500',
    },
    {
        title: 'Custom web apps',
        summary: 'Client portals, dashboards and internal tools for work a normal website can’t do.',
        includes: [
            'Logins, teams and permission levels',
            'Dashboards built around how you work',
            'Live updates, payments and links to other services',
        ],
        from: true,
        price: '£2,500',
    },
    {
        title: 'AI features',
        summary: 'Something genuinely useful added to a new or existing app.',
        includes: [
            'Predictions and insights from your own data',
            'On-device AI where privacy matters',
            'An honest answer on whether you need AI at all',
        ],
        from: true,
        price: '£500',
    },
    {
        title: 'Smart device prototypes',
        summary: 'Sensors, alerts and remote control, built to prove your idea works.',
        includes: [
            'Hardware setup and device programming',
            'Phone alerts and remote control',
            'A working prototype you can demo',
        ],
        from: true,
        price: '£750',
        note: 'Parts charged at cost',
    },
    {
        title: 'Fixes and upgrades',
        summary: 'Already have a site or app? I can repair it, improve it or add to it.',
        includes: [
            'Bug fixes and mobile layout problems',
            'Payments, email and other integrations',
            'New pages and features',
        ],
        from: false,
        price: '£35',
        unit: 'per hour',
        note: '2-hour minimum',
    },
];

export const carePlans = [
    {
        title: 'Essential care',
        price: '£35',
        summary: 'Hosting looked after, updates and checks, plus up to 30 minutes of small changes each month.',
    },
    {
        title: 'Plus care',
        price: '£75',
        summary: 'Everything in Essential, with up to 90 minutes of changes each month and priority on fixes.',
    },
];

export const work = [
    {
        title: 'Holis-Tech Wellness',
        detail: 'Booking and payments for a physiotherapy business in the UK and Anguilla.',
        image: '/holistech-wellness-screenshot.jpg',
        link: 'https://holistechwellness.com',
    },
    {
        title: 'Bundle Madness',
        detail: 'Online shop for luxury hair, with secure checkout and a product dashboard.',
        image: '/bundle-madness.jpg',
        link: 'https://bundlemadnesshair.com',
    },
    {
        title: 'The 411',
        detail: 'Drug awareness and sobriety tracking app, contracted by a university. In development.',
        image: '/the-411.jpg',
    },
];

export const steps = [
    { title: 'Tell me the idea', detail: 'Send a message with what you need. The first chat is free.' },
    { title: 'Get a fixed quote', detail: 'You’ll know the price, what’s included and the timeline before anything starts.' },
    { title: 'Pay 50% to start', detail: 'Bigger projects can be split into stages. You see progress as I build.' },
    { title: 'Launch', detail: 'You approve it, pay the balance and we go live.' },
];
