import fs from 'fs';

let content = fs.readFileSync('src/data/content.ts', 'utf8');

const newCategories = `export const categories = [
  { id: "room", label: "Room Design" },
  { id: "furniture", label: "Furniture" },
  { id: "outdoor", label: "Outdoor" },
  { id: "decoration", label: "Decoration" },
];

export const categoryLabel = [
  "Room Design",
  "Furniture",
  "Outdoor",
  "Decoration",
];`;

const newItems = `export const items = [
  { id: 1, category: "room", title: "The Restful Bedroom", description: "Designed for true rest", image: "https://images.unsplash.com/photo-1631048500344-8d01227385b3?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 2, category: "room", title: "The Living Room Sanctuary", description: "A space where everyone belongs", image: "https://images.unsplash.com/photo-1631048501813-f9eda5b0b527?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 3, category: "room", title: "The Focus Studio", description: "A home office designed to spark clarity", image: "https://images.unsplash.com/photo-1656646424956-cd6e88b678bc?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 4, category: "furniture", title: "Ergonomic Oak Chair", description: "Crafted to support your posture", image: "https://images.unsplash.com/photo-1711122842625-bc173073c0be?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 5, category: "furniture", title: "Minimal Coffee Table", description: "Rounded edges and solid oak", image: "https://images.unsplash.com/photo-1578652067661-db3ff4ef1215?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 6, category: "furniture", title: "Low Platform Bed", description: "Japanese-inspired low profile", image: "https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?q=80&w=1742&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 7, category: "furniture", title: "Open Wall Shelf", description: "A floating shelf that doubles as art", image: "https://images.unsplash.com/photo-1766047125728-ebff5afcf314?q=80&w=1160&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 8, category: "furniture", title: "Linen Tripod Floor Lamp", description: "Solid oak tripod base", image: "https://images.unsplash.com/photo-1625479968313-7ed87d36e11d?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 9, category: "furniture", title: "Oak Round Side Table", description: "A slim accent table", image: "https://images.unsplash.com/photo-1605545258459-f10109449620?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 10, category: "outdoor", title: "Teak Terrace Collection", description: "Bring the Japandi spirit outside", image: "https://images.unsplash.com/photo-1668922289579-af1be8588110?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 11, category: "outdoor", title: "Rattan Hanging Lantern", description: "A woven rattan lantern", image: "https://images.unsplash.com/photo-1626268217663-2862ceaf1c34?q=80&w=1750&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 12, category: "outdoor", title: "Concrete Garden Stool", description: "A versatile stone stool", image: "https://images.unsplash.com/photo-1604918078588-323521b89a3f?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 13, category: "decoration", title: "Rattan Storage Basket", description: "Handwoven natural fiber basket", image: "https://images.unsplash.com/photo-1598030304671-5aa1d6f21128?q=80&w=800&auto=format&fit=crop" },
  { id: 14, category: "decoration", title: "Abstract Canvas Art", description: "Textured beige and cream tones", image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=800&auto=format&fit=crop" },
  { id: 15, category: "decoration", title: "Dried Pampas Grass", description: "Soft natural accent", image: "https://images.unsplash.com/photo-1601837895063-e3802e4fb80f?q=80&w=800&auto=format&fit=crop" },
  { id: 16, category: "decoration", title: "Minimalist Wall Clock", description: "Silent movement in natural wood", image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?q=80&w=800&auto=format&fit=crop" },
  { id: 17, category: "decoration", title: "Oat Linen Throw", description: "Soft, breathable, and endlessly cozy", image: "https://images.unsplash.com/photo-1599696848652-f0ff23bc911f?q=80&w=800&auto=format&fit=crop" },
  { id: 18, category: "decoration", title: "Scented Soy Candle", description: "Hinoki wood and bergamot", image: "https://images.unsplash.com/photo-1602874801007-bd458fc1d917?q=80&w=800&auto=format&fit=crop" }
];`;

content = content.replace(/export const categories = \[[^\]]+\];[\s\n]*export const categoryLabel = \[[^\]]+\];/, newCategories);
content = content.replace(/export const items = \[[^;]+\];/s, newItems);

fs.writeFileSync('src/data/content.ts', content);
