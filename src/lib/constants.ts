export type MenuItem = {
    id: number;
    name: string;
    price: number;
    description: string;
    image: string;
    category: "Appetizers" | "Main Courses" | "Sides & Salads" | "Desserts" | "Cocktails";
    tags?: string[]; // e.g., "Popular", "Spicy", "Vegan"
    dietary?: ("Vegan" | "Gluten Free" | "Spicy")[];
};

export const MENU_ITEMS: MenuItem[] = [
    {
        id: 1,
        name: "Truffle Arancini",
        price: 16,
        description: "Wild mushroom risotto spheres, truffle zest, and a melting core of mozzarella.",
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=2670&auto=format&fit=crop",
        category: "Appetizers",
        tags: ["Popular"],
        dietary: ["Gluten Free"],
    },
    {
        id: 2,
        name: "Burrata Harvest",
        price: 18,
        description: "Creamy Puglia burrata, heirloom cherry tomatoes, cold-pressed olive oil.",
        image: "https://images.unsplash.com/photo-1544265050-a92ceae296c0?q=80&w=2670&auto=format&fit=crop",
        category: "Appetizers",
        dietary: [],
    },
    {
        id: 3,
        name: "Ahi Tuna Tartare",
        price: 19,
        description: "Hand-cut Ahi tuna, avocado mousse, pickled ginger, and sesame crisps.",
        image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=2669&auto=format&fit=crop",
        category: "Appetizers",
        tags: ["Spicy"],
        dietary: ["Spicy"],
    },
    {
        id: 4,
        name: "Pan-Seared Wagyu Ribeye",
        price: 52,
        description: "Grade A5 Wagyu, potato pavé, honey-glazed carrots, and a signature red wine reduction. Finished with smoked sea salt.",
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=2670&auto=format&fit=crop",
        category: "Main Courses",
        tags: ["Signature Dish"],
        dietary: ["Gluten Free"],
    },
    {
        id: 5,
        name: "Miso Glazed Black Cod",
        price: 38,
        description: "Bok choy, ginger-infused forbidden rice, dashi broth.",
        image: "https://images.unsplash.com/photo-1545696516-e421cd783857?q=80&w=2670&auto=format&fit=crop",
        category: "Main Courses",
        dietary: ["Gluten Free"],
    },
    {
        id: 6,
        name: "Wild Mushroom Risotto",
        price: 28,
        description: "Arborio rice, seasonal foraged mushrooms, cashew cream, truffle oil.",
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=2670&auto=format&fit=crop",
        category: "Main Courses",
        dietary: ["Vegan", "Gluten Free"],
    },
];
