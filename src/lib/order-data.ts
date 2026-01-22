export type OrderItem = {
    id: number;
    name: string;
    price: number;
    description: string;
    image: string;
    category: "Popular" | "Appetizers" | "Main Course" | "Desserts" | "Beverages";
    bestseller?: boolean;
};

export const ORDER_ITEMS: OrderItem[] = [
    {
        id: 1,
        name: "Truffle Burger",
        price: 18.00,
        description: "Wagyu beef, truffle oil, brioche bun, house-made aioli and aged cheddar.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=2487&auto=format&fit=crop",
        category: "Popular",
        bestseller: true,
    },
    {
        id: 2,
        name: "Garden Fresh Salad",
        price: 14.00,
        description: "Organic seasonal greens, cherry tomatoes, balsamic vinaigrette.",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2670&auto=format&fit=crop",
        category: "Appetizers",
    },
    {
        id: 3,
        name: "Pasta Carbonara",
        price: 19.00,
        description: "Handmade pasta, pancetta, pecorino romano, and farm-fresh egg yolk.",
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=2671&auto=format&fit=crop",
        category: "Main Course",
    },
    {
        id: 4,
        name: "Grilled Salmon",
        price: 24.00,
        description: "Wild-caught salmon, lemon butter sauce, asparagus.",
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=2670&auto=format&fit=crop",
        category: "Main Course",
    },
    {
        id: 5,
        name: "Tiramisu",
        price: 12.00,
        description: "Classic Italian dessert with espresso-soaked ladyfingers.",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=2574&auto=format&fit=crop",
        category: "Desserts",
    },
];
