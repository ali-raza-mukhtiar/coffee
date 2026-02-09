export interface CoffeeProduct {
    id: string;
    name: string;
    description: string;
    price: string;
    rating: number;
    image: string;
    features: string[];
}

export const coffeeProducts: CoffeeProduct[] = [
    {
        id: 'cappuccino',
        name: 'Cappuccino',
        description: 'Cappuccino is a latte made with more foam than steamed milk, often topped with cocoa powder.',
        price: '$3.50',
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1534706936160-d5ee67737249?q=80&w=800',
        features: ['Espresso', 'Steamed Milk', 'Foam']
    },
    {
        id: 'latte',
        name: 'Latte',
        description: 'Latte is a coffee drink made with espresso and steamed milk. Rich, creamy, balanced.',
        price: '$4.00',
        rating: 5.0,
        image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800',
        features: ['Espresso', 'Steamed Milk', 'Light Foam']
    },
    {
        id: 'mocha',
        name: 'Mocha',
        description: 'Mocha is a coffee beverage where dark espresso meets rich chocolate and creamy milk.',
        price: '$4.50',
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?q=80&w=800',
        features: ['Espresso', 'Chocolate', 'Steamed Milk']
    }
];

export interface FeatureHighlight {
    title: string;
    description: string;
    position: 'left' | 'right';
}

export const features: FeatureHighlight[] = [
    {
        title: 'High-Quality Beans',
        description: 'High-quality beans are a single told story about craft, dedication, and the culinary journey where every sip is unique.',
        position: 'left'
    },
    {
        title: 'Individual Approach',
        description: 'Most visitors expect coffee culture today is meticulously designed and economically managed. Individual approach.',
        position: 'right'
    },
    {
        title: 'Atmosphere of Inspiration',
        description: 'The surrounding ambiance influences the depth of taste. We create spaces where creativity flows as freely as our coffee.',
        position: 'left'
    },
    {
        title: 'Professional Baristas',
        description: 'Professional Baristas are service professionals and deliver rich experiences with every custom coffee crafted perfectly.',
        position: 'right'
    }
];
