"use client";

import { categories } from "@/data/products";

interface MenuTabsProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function MenuTabs({
  activeCategory,
  onCategoryChange,
}: MenuTabsProps) {
  const allTabs = [{ id: "all", label: "All" }, ...categories];

  return (
    <div className="flex flex-row gap-2 overflow-x-auto scrollbar-hide">
      {allTabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onCategoryChange(tab.id)}
          className={`px-4 py-2 rounded-full text-sm transition-all whitespace-nowrap ${
            activeCategory === tab.id
              ? "bg-amber text-charcoal-950 font-semibold"
              : "bg-charcoal-800 text-charcoal-300 hover:bg-charcoal-700"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
