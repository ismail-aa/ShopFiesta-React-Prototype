import type { Product } from '../types/Products';
import laptopImg from '../assets/images/laptop1.jpg';
import shoesImg from '../assets/images/shoes1.jpg';
import watchImg from '../assets/images/smartwatch1.png';
import coffeeImg from '../assets/images/coffeemaker.jpeg';
import speakerImg from '../assets/images/speaker1.jpg';

export const products: Product[] = [
  {
    name: "Omen 16 Gaming Laptop",
    image: laptopImg,
    price: 1999.99,
    category: "Laptops",
    quantity: 10,
    date: "2024-06-01"
  },
  {
    name: "Running Shoes",
    image: shoesImg,
    price: 599.99,
    category: "Footwear",
    quantity: 25,
    date: "2024-05-28"
  },
  {
    name: "Smart Watch",
    image: watchImg,
    price: 749.99,
    category: "Wearables",
    quantity: 12,
    date: "2024-06-03"
  },
  {
    name: "Coffee Maker",
    image: coffeeImg,
    price: 179.99,
    category: "Home Appliances",
    quantity: 8,
    date: "2024-05-30"
  },
  {
    name: "Bluetooth Speaker",
    image: speakerImg,
    price: 59.99,
    category: "Audio",
    quantity: 0,
    date: "2024-06-02"
  },
  {
    name: "Omen 17 Gaming Laptop",
    image: laptopImg,
    price: 2099.99,
    category: "Laptops",
    quantity: 3,
    date: "2025-01-06"
  }
];