import { Leaf, Palette, Home, MessageCircle, PenTool, Package } from "lucide-react";

export const philosophyValues = [
  {
    icon: Leaf,
    title: "Natural Materials Only",
    desc: "Solid oak, linen, clay, rattan. Every piece is chosen for how it feels, not just how it looks.",
  },
  {
    icon: Palette,
    title: "Your Palette, Our Expertise",
    desc: "We build around your taste, from warm creams to deep sage, the colors are always yours.",
  },
  {
    icon: Home,
    title: "Made for Real Living",
    desc: "Beautiful doesn't mean untouchable. Our spaces are designed to be lived in, fully and joyfully.",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Discovery & Vision",
    description: "We start by understanding your lifestyle, taste, and the unique challenges of your space.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Concept & Design",
    description: "Our team crafts a cohesive design language with 3D renders, material boards, and layouts.",
    icon: PenTool,
  },
  {
    number: "03",
    title: "Procurement & Styling",
    description: "We handle the sourcing of bespoke furniture and curate the final styling down to the accessories.",
    icon: Package,
  },
];

export const faqs = [
  {
    q: "Do you only do Japandi style?",
    a: "While Japandi is our signature, our principles of natural materials and thoughtful curation apply well to Minimalist, Mid-Century Modern, and Wabi-Sabi interiors.",
  },
  {
    q: "How long does a full home project take?",
    a: "Typically, the design phase takes 4-6 weeks, and procurement/installation takes another 8-12 weeks depending on custom furniture lead times.",
  },
  {
    q: "Do you offer online consultations?",
    a: "Yes! We offer a Remote Design Package where we provide the layout, shopping list, and style guides for you to execute locally.",
  },
  {
    q: "Is custom furniture more expensive?",
    a: "Not necessarily. We work directly with local artisans, which often allows us to create bespoke pieces at prices comparable to high-end retail imports.",
  },
];

export const clientStories = [
  {
    id: 1,
    client: "Saranya & Krit",
    location: "Sukhumvit Penthouse",
    quote: "Moonspace didn't just decorate our home; they changed how we live in it. The calm and warmth they brought in is something we feel the moment we walk through the door.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 2,
    client: "Ploy T.",
    location: "Ari Townhouse",
    quote: "The attention to detail is what sets them apart. From the texture of the linen to the tone of the oak, every single element was chosen with such intention.",
    image: "https://images.unsplash.com/photo-1557862921-37829c790f19?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 3,
    client: "Nichaphat S.",
    location: "Nonthaburi Home",
    quote: "We wanted a home that felt like a sanctuary away from the chaos of Bangkok. The team at Moonspace delivered exactly that. The 3D renders were exactly what we got.",
    image: "https://images.unsplash.com/photo-1758876019673-704b039d405c?q=80&w=1200&auto=format&fit=crop",
  },
];

export const socialImages = [
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=400&q=80"
];

export const categories = [
  { id: "room", label: "Room Design" },
  { id: "furniture", label: "Furniture" },
  { id: "outdoor", label: "Outdoor" },
  { id: "accessories", label: "Accessories" },
];

export const categoryLabel = [
  "Room Design",
  "Furniture",
  "Outdoor",
  "Accessories"
];

export const items = [
    { id: 1, category: "room", title: "The Restful Bedroom", description: "Designed for true rest", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop" },
    { id: 2, category: "room", title: "The Living Room Sanctuary", description: "A space where everyone belongs", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=800&auto=format&fit=crop" },
    { id: 3, category: "room", title: "The Focus Studio", description: "A home office designed to spark clarity", image: "https://images.unsplash.com/photo-1600566753086-00f18efc2291?q=80&w=800&auto=format&fit=crop" },
    { id: 4, category: "furniture", title: "Ergonomic Oak Chair", description: "Crafted to support your posture", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop" },
    { id: 5, category: "furniture", title: "Minimal Coffee Table", description: "Rounded edges and solid oak", image: "https://images.unsplash.com/photo-1600210491369-0eea31ac3bcfa?q=80&w=800&auto=format&fit=crop" },
    { id: 6, category: "furniture", title: "Low Platform Bed", description: "Japanese-inspired low profile", image: "https://images.unsplash.com/photo-1600566753190-17326c073ecb?q=80&w=800&auto=format&fit=crop" },
    { id: 7, category: "furniture", title: "Open Wall Shelf", description: "A floating shelf that doubles as art", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop" },
    { id: 8, category: "furniture", title: "Linen Tripod Floor Lamp", description: "Solid oak tripod base", image: "https://images.unsplash.com/photo-1600585154526-990dced4e5f9?q=80&w=800&auto=format&fit=crop" },
    { id: 9, category: "furniture", title: "Oak Round Side Table", description: "A slim accent table", image: "https://images.unsplash.com/photo-1600122976589-98ee3151ebc5?q=80&w=800&auto=format&fit=crop" },
    { id: 10, category: "outdoor", title: "Teak Terrace Collection", description: "Bring the Japandi spirit outside", image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=800&auto=format&fit=crop" },
    { id: 12, category: "outdoor", title: "Rattan Hanging Lantern", description: "A woven rattan lantern", image: "https://images.unsplash.com/photo-1600607687644-ac4f0eb6b4cc?q=80&w=800&auto=format&fit=crop" },
    { id: 13, category: "outdoor", title: "Concrete Garden Stool", description: "A versatile stone stool", image: "https://images.unsplash.com/photo-1600566752229-250882e7bccc?q=80&w=800&auto=format&fit=crop" },
    { id: 11, category: "accessories", title: "Wabi-Sabi Ceramic Set", description: "Handcrafted matte clay vases", image: "https://images.unsplash.com/photo-1600585153282-38d5dbdc95ff?q=80&w=800&auto=format&fit=crop" },
    { id: 14, category: "accessories", title: "Woven Jute Floor Cushion", description: "A grounding meditation cushion", image: "https://images.unsplash.com/photo-1600210491295-8e7c06ebccc1?q=80&w=800&auto=format&fit=crop" },
    { id: 15, category: "accessories", title: "Rattan Wall Art Panel", description: "A handwoven circular rattan panel", image: "https://images.unsplash.com/photo-1600566753095-26db12c222ff?q=80&w=800&auto=format&fit=crop" },
    { id: 16, category: "accessories", title: "Oat Linen Throw", description: "Soft, breathable, and endlessly cozy", image: "https://images.unsplash.com/photo-1600585154526-990dced4e5f9?q=80&w=800&auto=format&fit=crop" },
];
