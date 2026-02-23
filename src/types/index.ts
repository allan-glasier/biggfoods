export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url: string;
  address: {
    street: string;
    city: string;
    province: string;
    postalCode: string;
    country: string;
  };
  phone: string;
  email: string;
  socials: {
    facebook: string;
    instagram: string;
  };
  marketHours: string;
  marketName: string;
  foundedYear: number;
}

export interface Product {
  id: string;
  name: string;
  category: "beef" | "pork" | "rubs" | "sauces" | "classic-bbq";
  description: string;
  heat: number; // 0-5 scale
  image: string;
  featured?: boolean;
}

export interface TimelineEvent {
  year: number;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  location?: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  category?: string;
}
