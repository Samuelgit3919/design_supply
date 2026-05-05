// ─── Testimonial ─────────────────────────────────────────────────────────────
export interface Testimonial {
  id: string;
  name: string;
  location: string;
  avatar: string;
  rating: number;
  review: string;
  project: string;
  date: string;
}

// ─── Gallery Item ─────────────────────────────────────────────────────────────
export type GalleryCategory =
  | "all"
  | "walk-in"
  | "reach-in"
  | "wardrobe"
  | "dressing-room";

export interface GalleryImage {
  url: string;
  caption?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  image: string;           // cover / thumbnail
  album: GalleryImage[];   // full album shown in lightbox
  width: number;
  height: number;
  tags: string[];
  featured?: boolean;
  location?: string;
  completedDate?: string;
}

// ─── Service ─────────────────────────────────────────────────────────────────
export interface Service {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  icon: string;
  image: string;
  gallery: string[];
  features: string[];
  process: { step: number; title: string; desc: string }[];
  startingPrice: string;
  turnaround: string;
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────
export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

// ─── Team Member ─────────────────────────────────────────────────────────────
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  social: { linkedin?: string; instagram?: string };
}

// ─── Quote / Cart ─────────────────────────────────────────────────────────────
export interface QuoteItem {
  id: string;
  serviceId: string;
  serviceName: string;
  details: string;
  quantity: number;
}

export interface QuoteState {
  items: QuoteItem[];
  addItem: (item: Omit<QuoteItem, "id">) => void;
  removeItem: (id: string) => void;
  clearQuote: () => void;
}

// ─── Contact Form ─────────────────────────────────────────────────────────────
export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  message: string;
  budget: string;
}

// ─── API Response ─────────────────────────────────────────────────────────────
export interface ApiResponse<T> {
  data: T;
  status: "success" | "error";
  message?: string;
  pagination?: { page: number; limit: number; total: number; totalPages: number };
}
