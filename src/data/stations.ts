export interface Station {
    id: number;
    name: string;
    brand: string;
    logo: string;
    gasoline: number;
    diesel: number;
    distance: number; // km
    updated: string; // minutes ago
    promo?: string;
    promoType?: 'discount' | 'cashback' | 'free';
}

export const stations: Station[] = [
    {
        id: 1,
        name: "Shell Lacson",
        brand: "Shell",
        logo: "/logos/shell.svg",
        gasoline: 67.5,
        diesel: 65.9,
        distance: 1.2,
        updated: "15 mins ago",
        promo: "1L Free on 20L",
        promoType: "free",
    },
    {
        id: 2,
        name: "Petron Mandalagan",
        brand: "Petron",
        logo: "/logos/petron.svg",
        gasoline: 68.1,
        diesel: 66.3,
        distance: 2.0,
        updated: "30 mins ago",
        promo: "Cashback ₱20 via GCash",
        promoType: "cashback",
    },
    {
        id: 3,
        name: "Caltex Circumferential",
        brand: "Caltex",
        logo: "/logos/caltex.svg",
        gasoline: 67.8,
        diesel: 66.1,
        distance: 2.5,
        updated: "45 mins ago",
        promo: "Discount ₱2 per Liter",
        promoType: "discount",
    },
];