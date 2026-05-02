export type Book = {
  id: string;
  slug: string;
  title: string;
  author: string;
  category: string;
  price: number;
  compareAt?: number;
  rating: number;
  pages: number;
  format: string;
  language: string;
  published: string;
  description: string;
  quote: string;
  tags: string[];
  inventory: number;
  cover: {
    from: string;
    via: string;
    to: string;
    foil: string;
  };
  featured?: boolean;
};

export const books: Book[] = [
  {
    id: "b-101",
    slug: "between-ink-and-stars",
    title: "Between Ink and Stars",
    author: "Mina Haddad",
    category: "Literary Fiction",
    price: 32,
    compareAt: 40,
    rating: 4.9,
    pages: 368,
    format: "Hardcover",
    language: "English",
    published: "2026",
    description:
      "A luminous novel about memory, migration, and the quiet bravery of beginning again.",
    quote: "A soft, exacting story with a pulse that stays with you.",
    tags: ["New arrival", "Editor's pick", "Hardcover"],
    inventory: 18,
    featured: true,
    cover: {
      from: "#4A2C2A",
      via: "#735046",
      to: "#C9A66B",
      foil: "#F5E9DC",
    },
  },
  {
    id: "b-102",
    slug: "atlas-of-silent-cities",
    title: "Atlas of Silent Cities",
    author: "Omar Selim",
    category: "Architecture",
    price: 44,
    rating: 4.8,
    pages: 284,
    format: "Large format",
    language: "English",
    published: "2025",
    description:
      "A beautifully photographed survey of abandoned civic spaces and the stories held by their walls.",
    quote: "For readers who collect places as much as pages.",
    tags: ["Design", "Giftable", "Illustrated"],
    inventory: 9,
    featured: true,
    cover: {
      from: "#1F2933",
      via: "#53645E",
      to: "#C9A66B",
      foil: "#FFF6E8",
    },
  },
  {
    id: "b-103",
    slug: "the-gold-thread",
    title: "The Gold Thread",
    author: "Leila Mansour",
    category: "History",
    price: 28,
    compareAt: 34,
    rating: 4.7,
    pages: 412,
    format: "Paperback",
    language: "English",
    published: "2024",
    description:
      "A sweeping history of trade routes, artisans, and the materials that shaped empires.",
    quote: "Exacting research wrapped in elegant storytelling.",
    tags: ["Bestseller", "History", "Paperback"],
    inventory: 31,
    featured: true,
    cover: {
      from: "#6F3D2E",
      via: "#A77044",
      to: "#E7C879",
      foil: "#1A1A1A",
    },
  },
  {
    id: "b-104",
    slug: "quiet-systems",
    title: "Quiet Systems",
    author: "Nadia Crane",
    category: "Business",
    price: 36,
    rating: 4.6,
    pages: 256,
    format: "Hardcover",
    language: "English",
    published: "2026",
    description:
      "A practical guide to building calmer teams, cleaner processes, and work that does not fray at the edges.",
    quote: "Sharp, humane, and refreshingly usable.",
    tags: ["Productivity", "Leadership", "New arrival"],
    inventory: 14,
    cover: {
      from: "#33453B",
      via: "#6F7D67",
      to: "#D5B26F",
      foil: "#FFF8ED",
    },
  },
  {
    id: "b-105",
    slug: "saffron-moon",
    title: "Saffron Moon",
    author: "Yara Qasim",
    category: "Poetry",
    price: 24,
    rating: 4.9,
    pages: 144,
    format: "Clothbound",
    language: "English",
    published: "2025",
    description:
      "A compact collection of poems on devotion, distance, and the rituals that make a home.",
    quote: "Small enough for a coat pocket, rich enough for a year.",
    tags: ["Poetry", "Clothbound", "Giftable"],
    inventory: 22,
    cover: {
      from: "#7E3931",
      via: "#B56C4D",
      to: "#F0C775",
      foil: "#FFF8ED",
    },
  },
  {
    id: "b-106",
    slug: "machine-gardens",
    title: "Machine Gardens",
    author: "Theo Vance",
    category: "Technology",
    price: 39,
    rating: 4.5,
    pages: 332,
    format: "Hardcover",
    language: "English",
    published: "2025",
    description:
      "An accessible exploration of AI, ecology, and how technical systems borrow from living ones.",
    quote: "A generous bridge between code, soil, and imagination.",
    tags: ["Technology", "Science", "Hardcover"],
    inventory: 12,
    cover: {
      from: "#253342",
      via: "#3F6672",
      to: "#C9A66B",
      foil: "#F5E9DC",
    },
  },
];

export const categories = ["All", ...Array.from(new Set(books.map((book) => book.category)))];

export const featuredBooks = books.filter((book) => book.featured);

export function getBookBySlug(slug: string) {
  return books.find((book) => book.slug === slug);
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}
