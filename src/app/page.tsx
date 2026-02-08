"use client";

import { useState, useMemo } from "react";
import { MENU_ITEMS, CATEGORIES } from "@/lib/constants";
import CategoryTabs from "@/components/CategoryTabs";
import MenuItem, { CartItem } from "@/components/MenuItem";
import CartFloatingButton from "@/components/CartFloatingButton";
import WaiterOverlay from "@/components/WaiterOverlay";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [waiterOverlayOpen, setWaiterOverlayOpen] = useState(false);
  const [completedItems, setCompletedItems] = useState<Set<string>>(new Set());

  const filteredItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const totalItemCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const addToCart = (id: string, name: string, price: number) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        return prev.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { id, name, price, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (!existing) return prev;
      if (existing.quantity === 1) {
        return prev.filter((item) => item.id !== id);
      }
      return prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      );
    });
  };

  const getQuantity = (id: string) => {
    return cart.find((item) => item.id === id)?.quantity ?? 0;
  };

  const toggleComplete = (id: string) => {
    setCompletedItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-slate-900 pb-24">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-2xl mx-auto px-4 py-6">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-amber-50 tracking-tight">
            Le Bistro
          </h1>
          <p className="text-slate-400 mt-1 font-medium">
            Scan to view our menu
          </p>
        </div>
      </header>

      {/* Category Tabs */}
      <div className="max-w-2xl mx-auto px-4 pt-4">
        <CategoryTabs
          categories={CATEGORIES}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />
      </div>

      {/* Menu Grid */}
      <main className="max-w-2xl mx-auto px-4 py-6">
        <div className="space-y-4">
          {filteredItems.map((item) => (
            <MenuItem
              key={item.id}
              id={item.id}
              name={item.name}
              price={item.price}
              quantity={getQuantity(item.id)}
              onAdd={() => addToCart(item.id, item.name, item.price)}
              onRemove={() => removeFromCart(item.id)}
            />
          ))}
        </div>
      </main>

      {/* Waiter View - Floating Button */}
      <CartFloatingButton
        itemCount={totalItemCount}
        onClick={() => setWaiterOverlayOpen(true)}
      />

      {/* Waiter View - Full Screen Overlay */}
      <WaiterOverlay
        isOpen={waiterOverlayOpen}
        onClose={() => setWaiterOverlayOpen(false)}
        cart={cart}
        completedItems={completedItems}
        onToggleComplete={toggleComplete}
      />
    </div>
  );
}
