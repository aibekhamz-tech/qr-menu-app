"use client";

import { Wine, UtensilsCrossed, Cake } from "lucide-react";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Drinks: <Wine className="w-5 h-5" />,
  Mains: <UtensilsCrossed className="w-5 h-5" />,
  Desserts: <Cake className="w-5 h-5" />,
};

interface CategoryTabsProps {
  categories: string[];
  activeCategory: string;
  onSelect: (category: string) => void;
}

export default function CategoryTabs({
  categories,
  activeCategory,
  onSelect,
}: CategoryTabsProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          className={`
            flex items-center gap-2 px-5 py-3 rounded-xl whitespace-nowrap
            transition-all duration-300 ease-out
            ${
              activeCategory === category
                ? "bg-amber-600/90 text-white shadow-lg shadow-amber-900/30"
                : "bg-slate-800/80 text-slate-400 hover:bg-slate-700 hover:text-slate-200"
            }
          `}
        >
          {CATEGORY_ICONS[category]}
          <span className="font-medium">{category}</span>
        </button>
      ))}
    </div>
  );
}
