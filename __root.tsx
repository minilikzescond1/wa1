import dish1 from "@/assets/dish-1.jpg";
import dish2 from "@/assets/dish-2.jpg";
import dish3 from "@/assets/dish-3.jpg";
import coffee from "@/assets/coffee.jpg";

export type MenuItem = {
  id: string;
  name: string;
  amharic?: string;
  description: string;
  price: number;
  category: "Beyaynetu" | "Tibs & Wot" | "Vegetarian" | "Coffee & Drinks";
  tags?: ("Spicy" | "Vegan" | "Popular" | "New" | "Chef's Pick")[];
  image: string;
};

export const MENU: MenuItem[] = [
  {
    id: "beyaynetu-royal",
    name: "Royal Beyaynetu",
    amharic: "ቤያይነቱ",
    description: "A grand vegetarian platter of misir, shiro, atkilt, gomen and more on fresh injera.",
    price: 480,
    category: "Beyaynetu",
    tags: ["Vegan", "Popular"],
    image: dish3,
  },
  {
    id: "mahaberawi",
    name: "Mahaberawi Combo",
    amharic: "ማሕበራዊ",
    description: "Chef's signature combination — doro wot, tibs, kitfo, and seasonal vegetables to share.",
    price: 720,
    category: "Beyaynetu",
    tags: ["Chef's Pick", "Spicy"],
    image: dish2,
  },
  {
    id: "doro-wot",
    name: "Doro Wot",
    amharic: "ዶሮ ወጥ",
    description: "Slow-cooked chicken in berbere sauce, finished with hard-boiled egg and ayib cheese.",
    price: 380,
    category: "Tibs & Wot",
    tags: ["Spicy", "Popular"],
    image: dish1,
  },
  {
    id: "kitfo",
    name: "Kitfo Special",
    amharic: "ክትፎ",
    description: "Hand-minced beef tossed in spiced butter and mitmita, served with kocho and ayib.",
    price: 520,
    category: "Tibs & Wot",
    tags: ["Chef's Pick"],
    image: dish2,
  },
  {
    id: "shiro",
    name: "Shiro Tegabino",
    amharic: "ሽሮ",
    description: "Hot earthenware bowl of spiced chickpea purée — comfort in every scoop.",
    price: 220,
    category: "Vegetarian",
    tags: ["Vegan"],
    image: dish3,
  },
  {
    id: "gomen",
    name: "Gomen Besiga",
    amharic: "ጎመን በስጋ",
    description: "Tender collard greens slow-cooked with garlic, ginger, and a touch of smoke.",
    price: 260,
    category: "Vegetarian",
    tags: ["New"],
    image: dish1,
  },
  {
    id: "buna",
    name: "Ethiopian Buna Ceremony",
    amharic: "ቡና",
    description: "Freshly roasted, hand-ground beans brewed in a jebena. Served with frankincense.",
    price: 180,
    category: "Coffee & Drinks",
    tags: ["Popular"],
    image: coffee,
  },
  {
    id: "spris",
    name: "Spris (Layered Juice)",
    amharic: "ስፕሪስ",
    description: "Layered avocado, mango, and papaya juice — bright, thick, refreshing.",
    price: 140,
    category: "Coffee & Drinks",
    tags: ["Vegan"],
    image: coffee,
  },
];

export const CATEGORIES = ["All", "Beyaynetu", "Tibs & Wot", "Vegetarian", "Coffee & Drinks"] as const;
