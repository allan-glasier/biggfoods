import { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "Big G Foods",
  tagline: "Premium Artisan Jerky & BBQ",
  description:
    "Handcrafted jerky, bier sticks, sauces & rubs made in Edmonton, AB since 2012. Find us at the Old Strathcona Farmers' Market every Saturday.",
  url: "https://biggfoods.ca",
  address: {
    street: "10310 83 Ave NW",
    city: "Edmonton",
    province: "AB",
    postalCode: "T6E 2C6",
    country: "CA",
  },
  phone: "(780) 907-7227",
  email: "info@biggfoods.ca",
  socials: {
    facebook: "https://www.facebook.com/BigGFoods",
    instagram: "https://www.instagram.com/biggfoods",
  },
  marketHours: "Saturday: 8 AM – 3 PM\nSunday: 11 AM – 3 PM",
  marketName: "Old Strathcona Farmers' Market",
  foundedYear: 2012,
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "The Menu" },
  { href: "/about", label: "Meet Big G" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Holla at G" },
];
