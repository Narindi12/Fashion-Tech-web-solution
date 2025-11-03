import { Product } from "../types";

// Sample products. Replace image paths later with your actual images under /public/images
export const products: Product[] = [
  {
    id: "krt-001",
    name: "Classic Cotton Kurta",
    category: "Kurta",
    price: 49.99,
    mrp: 69.99,
    sizes: ["S", "M", "L", "XL", "XXL"],
    color: "Ivory",
    description: "Breathable cotton kurta ideal for festivals and casual wear.",
    image: "/images/kurta-1.jpg"
  },
  {
    id: "shr-002",
    name: "Regal Sherwani",
    category: "Sherwani",
    price: 199.0,
    mrp: 249.0,
    sizes: ["M", "L", "XL"],
    color: "Maroon Gold",
    description: "Embroidered sherwani with intricate detailing for weddings.",
    image: "/images/sherwani-1.jpg"
  },
  {
    id: "bgl-003",
    name: "Bandhgala Jacket",
    category: "Bandhgala",
    price: 129.0,
    sizes: ["S", "M", "L", "XL"],
    color: "Charcoal",
    description: "Structured bandhgala jacket that elevates semi-formal looks.",
    image: "/images/bandhgala-1.jpg"
  },
  {
    id: "ndj-004",
    name: "Nehru Jacket",
    category: "Nehru Jacket",
    price: 79.0,
    sizes: ["S", "M", "L", "XL"],
    color: "Teal",
    description: "Timeless sleeveless jacket; layer over kurta or shirt.",
    image: "/images/nehru-1.jpg"
  },
  {
    id: "dht-005",
    name: "Silk Dhoti",
    category: "Dhoti",
    price: 39.0,
    sizes: ["Std"],
    color: "Cream",
    description: "Traditional silk dhoti with zari border.",
    image: "/images/dhoti-1.jpg"
  },
  {
    id: "pht-006",
    name: "Pathani Suit",
    category: "Pathani",
    price: 89.0,
    sizes: ["S", "M", "L", "XL"],
    color: "Navy",
    description: "Comfort-first Pathani suit with a modern cut.",
    image: "/images/pathani-1.jpg"
  },
  {
    id: "iws-007",
    name: "Indo‑Western Set",
    category: "Indo‑Western",
    price: 159.0,
    sizes: ["M", "L", "XL"],
    color: "Black",
    description: "Fusion set that blends classic Indian silhouettes with western flair.",
    image: "/images/indo-1.jpg"
  },
  {
    id: "krs-008",
    name: "Kurta Set (Kurta + Pajama)",
    category: "Kurta Set",
    price: 99.0,
    mrp: 119.0,
    sizes: ["S", "M", "L", "XL", "XXL"],
    color: "Mustard",
    description: "Complete kurta set for a no‑fuss festive outfit.",
    image: "/images/kurtaset-1.jpg"
  }
];

export const categories = [
  "Kurta",
  "Kurta Set",
  "Sherwani",
  "Bandhgala",
  "Nehru Jacket",
  "Dhoti",
  "Pathani",
  "Indo‑Western",
];
