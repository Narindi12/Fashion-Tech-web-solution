export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  mrp?: number;
  sizes: string[];
  color?: string;
  description: string;
  image: string; // path under /public/images or external URL
};

export type CartItem = {
  productId: string;
  qty: number;
  size?: string;
};
