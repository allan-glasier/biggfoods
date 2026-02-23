"use client";

import { motion } from "framer-motion";
import { Product } from "@/types";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { staggerItem } from "@/components/animations/StaggerChildren";
import { categories } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const categoryLabel =
    categories.find((c) => c.id === product.category)?.label ?? product.category;

  return (
    <motion.div variants={staggerItem} className="h-full">
      <Card className="h-full flex flex-col">
        <div className="bg-charcoal-800 aspect-square rounded-lg mb-4 flex items-center justify-center">
          <span className="text-charcoal-400 text-sm text-center px-4">
            {product.name}
          </span>
        </div>
        <div>
          <Badge variant="amber">{categoryLabel}</Badge>
        </div>
        <h3 className="font-display text-xl text-charcoal-100 mt-2">
          {product.name}
        </h3>
        <p className="text-sm text-charcoal-400 mt-2 flex-1">{product.description}</p>
      </Card>
    </motion.div>
  );
}
