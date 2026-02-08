"use client";

import { ClipboardList } from "lucide-react";

interface CartFloatingButtonProps {
  itemCount: number;
  onClick: () => void;
}

export default function CartFloatingButton({
  itemCount,
  onClick,
}: CartFloatingButtonProps) {
  return (
    <button
      onClick={onClick}
      className="
        fixed bottom-6 right-6 z-40
        flex items-center justify-center gap-2
        px-6 py-4 rounded-2xl
        bg-amber-600 hover:bg-amber-500 text-white
        shadow-xl shadow-amber-900/40
        transition-all duration-300 hover:scale-105
      "
    >
      <ClipboardList className="w-6 h-6" />
      <span className="font-bold text-lg">{itemCount}</span>
      <span className="hidden sm:inline">items</span>
    </button>
  );
}
