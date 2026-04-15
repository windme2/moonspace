const fs = require('fs');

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
  {
    id: 1,
    category: "room",
    title: "The Restful Bedroom",
    description: "Designed for true rest",
    image:
      "/assets/image-13.webp",
  },
  {
    id: 2,
    category: "room",
    title: "The Living Room Sanctuary",
    description: "A space where everyone belongs",
    image:
      "/assets/image-14.webp",
  },
  {
    id: 3,
    category: "room",
    title: "The Focus Studio",
    description: "A home office designed to spark clarity",
    image:
      "/assets/image-15.webp",
  },
  {
    id: 4,
    category: "furniture",
    title: "Ergonomic Oak Chair",
    description: "Crafted to support your posture",
    image:
      "/assets/image-16.webp",
  },
  {
    id: 5,
    category: "furniture",
    title: "Minimal Table",
    description: "Rounded edges and solid oak",
    image:
      "/assets/image-17.webp",
  },
  {
    id: 6,
    category: "furniture",
    title: "Low Platform Bed",
    description: "Japanese-inspired low profile",
    image:
      "/assets/image-18.webp",
  },
  {
    id: 7,
    category: "furniture",
    title: "Open Wall Shelf",
    description: "A floating shelf that doubles as art",
    image:
      "/assets/image-19.webp",
  },
  {
    id: 8,
    category: "furniture",
    title: "Linen Tripod Floor Lamp",
    description: "Solid oak tripod base",
    image:
      "/assets/image-20.webp",
  },
  {
    id: 9,
    category: "furniture",
    title: "Oak Round Side Table",
    description: "A slim accent table",
    image:
      "/assets/image-21.webp",
  },
  {
    id: 10,
    category: "outdoor",
    title: "Teak Terrace Collection",
    description: "Bring the Japandi spirit outside",
    image:
      "/assets/image-22.webp",
  },
  {
    id: 11,
    category: "outdoor",
    title: "Rattan Hanging Lantern",
    description: "A woven rattan lantern",
    image:
      "/assets/image-23.webp",
  },
  {
    id: 12,
    category: "outdoor",
    title: "Concrete Garden Stool",
    description: "A versatile stone stool",
    image:
      "/assets/image-24.webp",
  },
  {
    id: 13,
    category: "decoration",
    title: "Rattan Storage Basket",
    description: "Handwoven natural fiber basket",
    image:
      "/assets/image-26.webp",
  },
  {
    id: 14,
    category: "decoration",
    title: "Abstract Canvas Art",
    description: "Textured beige and cream tones",
    image:
      "/assets/image-11.webp",
  },
  {
    id: 15,
    category: "decoration",
    title: "Dried Pampas Grass",
    description: "Soft natural accent",
    image:
      "/assets/image-12.webp",
  },
  {
    id: 16,
    category: "decoration",
    title: "Minimalist Wall Clock",
    description: "Silent movement in natural wood",
    image:
      "/assets/image-25.webp",
  },
  {
    id: 17,
    category: "decoration",
    title: "Oat Linen Throw",
    description: "Soft, breathable, and endlessly cozy",
    image:
      "/assets/image-10.webp",
  },
  {
    id: 18,
    category: "decoration",
    title: "Scented Soy Candle",
    description: "Hinoki wood and bergamot",
    image:
      "/assets/image-9.webp",
  },
];`;

content = content.replace(/export const categories = \[\s*\{ id: "room"[^\]]+\];\s*export const categoryLabel = \[\s*"[^\"]+"[^\]]+\];/m, newCategories);
content = content.replace(/export const items = \[\s*\{[^;]+\];/s, newItems);

fs.writeFileSync('src/data/content.ts', content, 'utf8');
