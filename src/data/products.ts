import { Product } from "@/types";

export const products: Product[] = [
  // Beef Jerky
  {
    id: "beef-original",
    name: "Original",
    category: "beef",
    description:
      "The jerky that started it all. Big G's most popular flavour blend and our best selling beef jerky. This is our flagship jerky that exemplifies what beef jerky should taste like. Hint: it's baconbeef.",
    heat: 0,
    image: "/images/products/beef-original.jpg",
    featured: true,
  },
  {
    id: "beef-pepper",
    name: "Pepper",
    category: "beef",
    description:
      "Our second most popular beef jerky flavour and considered by many as our most flavourful and balanced. If you like pepper, meet your new favourite jerky, dare I say that it's pepperfection!",
    heat: 2,
    image: "/images/products/beef-pepper.jpg",
  },
  {
    id: "beef-montreal",
    name: "Montreal Steak",
    category: "beef",
    description:
      "After several months of taste testing the discerning palates of our savvy customers, we are proud to include this classic Canadian flavour as a part of our beef jerky menu. Garlic, salt, pepper, spices and smoke make for the best steak you can take!",
    heat: 1,
    image: "/images/products/beef-montreal.jpg",
    featured: true,
  },
  {
    id: "beef-sweet-spicy",
    name: "Sweet N' Spicy",
    category: "beef",
    description:
      "We believe we have struck the perfect balance between spicy and flavourful. Turbinado sugar offsets the multiple chilies and peppers creating an enjoyable jerky experience that won't require a signed waiver and will still blow your mind.",
    heat: 3,
    image: "/images/products/beef-sweet-spicy.jpg",
    featured: true,
  },

  // Pork Jerky
  {
    id: "pork-basically-bacon",
    name: "Basically Bacon",
    category: "pork",
    description:
      "As a staunch beef jerky only man, when my butcher told me to try and make pork jerky, I resisted. I resisted hard. When I finally gave in, we utilized the same spice blend for our most popular Original beef jerky, added it to thick sliced pork leg and the Basically Bacon was born. It has quickly become our 2nd most popular flavour and there's a reason. Bacon. That's the reason.",
    heat: 0,
    image: "/images/products/pork-basically-bacon.jpg",
    featured: true,
  },

  // BBQ Rubs
  {
    id: "grub-rub",
    name: "Grub Rub",
    category: "rubs",
    description:
      "Our signature in-house rub was originally made for use on our pulled pork and remains the reason our Pulled Pork is one of the best in town. 14 key ingredients combine to create a flavour profile that will make you re-think your BBQ game entirely. Good on all proteins including chicken, pork, beef and fish. Use it as a seasoning spice for veggies, popcorn, burger mixes, eggs, etc. A great addition to any spice pantry, we promise you won't be disappointed!",
    heat: 1,
    image: "/images/products/grub-rub.jpg",
  },
  {
    id: "red-rub",
    name: "Red Rub",
    category: "rubs",
    description:
      "Big G's Red Rub marks the first time since starting our business in 2012 that we have developed a new BBQ focused product. We wanted to create something that accentuated the flavour of any red meat while still allowing the meat itself to be the star. Red Rub can be used simply as a steak seasoning right before grilling. Add it to your ground beef for gourmet flavoured burgers. Throw it on frozen patties to take them from ho-hum to yum-yum. Also great with Bison, Elk, Moose and Venison.",
    heat: 1,
    image: "/images/products/red-rub.jpg",
  },

  // BBQ Sauces
  {
    id: "liquid-gold",
    name: "Liquid Gold",
    category: "sauces",
    description:
      "The Sauce that started it all. After an estimated 38 failed batches, I threw out the rulebook and just put in what I thought would taste good. Soon after, Liquid Gold was born and is now our most popular sauce. Perfect on burgers, ribs, porkchops, hot dogs & chicken. Give your meats the Midas touch with Big G's Liquid Gold!",
    heat: 1,
    image: "/images/products/liquid-gold.jpg",
  },
  {
    id: "magic-mustard",
    name: "Magic Mustard",
    category: "sauces",
    description:
      "Our own in house secret recipe, inspired by true South Carolina Style BBQ which holds near and dear the title of the Mustard BBQ Sauce mecca. Made originally to enhance our Pulled Pork, it was soon discovered to be an incredible dipping sauce for almost any kind of Pub Style Appetizer and a delicious finishing sauce for almost all things BBQ. A sweet n' spicy blend that uses Maple Syrup and turbinado sugar for sweetness and a little cayenne for some back heat.",
    heat: 2,
    image: "/images/products/magic-mustard.jpg",
  },
  {
    id: "spicy-allsauce",
    name: "Notorious Big G's Spicy AllSauce",
    category: "sauces",
    description:
      "Our newest and wildest creation yet. It's east meets west. It's umami fusion at its finest. We have combined our award winning competition BBQ Grub Rub with classic Asian flavours like sweet thai chili, real deal sriracha and savoury dark soy. It's sweet, it's spicy, super balanced and ready to enhance your appetizer game immediately. Makes killer wings and a great dip for your appies. There are no bad ideas when you're packing an AllSauce!",
    heat: 3,
    image: "/images/products/spicy-allsauce.jpg",
  },

  // Classic BBQ
  {
    id: "pulled-pork",
    name: "Pulled Pork",
    category: "classic-bbq",
    description:
      "Big G's worst kept secret. We only make a few batches a year, and outside of this website, we don't ever talk about it. It's kinda like Fight Club, except it tastes better and doesn't hurt. Injected with secret flavours, Grub Rubbed for 24 hours, slow smoked for at least 12 hours, rest for 2 hours, hand pulled and packaged immediately. Just heat and eat at home. Might be the best pulled pork in the #YEG!",
    heat: 0,
    image: "/images/products/pulled-pork.jpg",
  },
];

export const categories = [
  { id: "beef" as const, label: "Beef Jerky" },
  { id: "pork" as const, label: "Pork Jerky" },
  { id: "rubs" as const, label: "BBQ Rubs" },
  { id: "sauces" as const, label: "BBQ Sauces" },
  { id: "classic-bbq" as const, label: "Classic BBQ" },
];
