"use client";

import { Plus, Minus } from "lucide-react";
import { useState } from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface MenuItemProps {
  id: string;
  name: string;
  price: number;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
}

export default function MenuItem({
  id,
  name,
  price,
  quantity,
  onAdd,
  onRemove,
}: MenuItemProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleAdd = () => {
    setIsAnimating(true);
    onAdd();
    setTimeout(() => setIsAnimating(false), 400);
  };

  return (
    <div
      className={`
        flex items-center justify-between gap-4 p-4 rounded-xl
        bg-slate-800/60 backdrop-blur-sm border border-slate-700/50
        transition-all duration-300
        ${isAnimating ? "animate-add-bounce ring-2 ring-amber-500/50" : ""}
      `}
    >
      <div className="flex-1 min-w-0">
        <h3 className="font-display font-semibold text-lg text-slate-100 truncate">
          {name}
        </h3>
        <p className="text-amber-400/90 font-medium">${price.toFixed(2)}</p>
      </div>

      <div className="flex items-center gap-2">
        {quantity > 0 ? (
          <>
            <button
              onClick={onRemove}
              className="p-2 rounded-full bg-slate-700 hover:bg-slate-600 text-slate-200 transition-colors"
              aria-label={`Remove ${name}`}
            >
              <Minus className="w-5 h-5" />
            </button>
            <span className="w-8 text-center font-semibold text-amber-400">
              {quantity}
            </span>
            <button
              onClick={handleAdd}
              className="p-2 rounded-full bg-amber-600 hover:bg-amber-500 text-white transition-colors"
              aria-label={`Add ${name}`}
            >
              <Plus className="w-5 h-5" />
            </button>
          </>
        ) : (
          <button
            onClick={handleAdd}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-amber-600 hover:bg-amber-500 text-white font-medium transition-all duration-200 hover:scale-105"
            aria-label={`Add ${name}`}
          >
            <Plus className="w-5 h-5" />
            <span>Add</span>
          </button>
        )}
      </div>
    </div>
  );
}
