"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { products } from "@/data/products";
import StaggerChildren from "@/components/animations/StaggerChildren";
import MenuTabs from "@/components/menu/MenuTabs";
import ProductCard from "@/components/menu/ProductCard";

export default function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <div>
      <MenuTabs
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
      <AnimatePresence mode="wait">
        <StaggerChildren
          key={activeCategory}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8"
        >
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </StaggerChildren>
      </AnimatePresence>
    </div>
  );
}
