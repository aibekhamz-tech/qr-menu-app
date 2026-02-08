"use client";

import { X } from "lucide-react";
import { CartItem } from "./MenuItem";

interface WaiterOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  completedItems: Set<string>;
  onToggleComplete: (id: string) => void;
}

export default function WaiterOverlay({
  isOpen,
  onClose,
  cart,
  completedItems,
  onToggleComplete,
}: WaiterOverlayProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-slate-700">
        <h2 className="text-2xl md:text-3xl font-display font-bold text-white">
          Order Summary
        </h2>
        <button
          onClick={onClose}
          className="p-3 rounded-full bg-slate-800 hover:bg-slate-700 text-white transition-colors"
          aria-label="Close"
        >
          <X className="w-8 h-8" />
        </button>
      </div>

      {/* Order List - Large, High Contrast */}
      <div className="overflow-y-auto p-6 space-y-4 max-h-[calc(100vh-120px)]">
        {cart.length === 0 ? (
          <p className="text-xl text-slate-500 text-center py-12">
            No items in order
          </p>
        ) : (
          cart.map((item) => (
            <label
              key={`${item.id}-${item.quantity}`}
              className={`
                flex items-center gap-6 p-6 rounded-lg cursor-pointer
                border-2 transition-all duration-200
                ${
                  completedItems.has(item.id)
                    ? "bg-slate-800/50 border-slate-600 opacity-60"
                    : "bg-slate-900 border-slate-700 hover:border-amber-600/50"
                }
              `}
            >
              <input
                type="checkbox"
                checked={completedItems.has(item.id)}
                onChange={() => onToggleComplete(item.id)}
                className="w-8 h-8 md:w-10 md:h-10 rounded border-2 border-slate-600 bg-slate-800 text-amber-500 focus:ring-amber-500 focus:ring-offset-0 cursor-pointer"
              />
              <div className="flex-1">
                <span className="text-xl md:text-2xl font-bold text-white block">
                  {item.name}
                </span>
                <span className="text-lg text-amber-400">
                  ×{item.quantity} — ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            </label>
          ))
        )}
      </div>

      {/* Total */}
      {cart.length > 0 && (
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-slate-900 border-t border-slate-700">
          <p className="text-2xl md:text-3xl font-bold text-white">
            Total: $
            {cart
              .reduce((sum, item) => sum + item.price * item.quantity, 0)
              .toFixed(2)}
          </p>
        </div>
      )}
    </div>
  );
}
