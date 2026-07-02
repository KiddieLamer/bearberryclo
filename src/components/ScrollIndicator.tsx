import React from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

export const ScrollIndicator: React.FC = () => {
  const handleScrollUp = () => {
    window.scrollBy({
      top: -window.innerHeight,
      behavior: "smooth",
    });
  };

  const handleScrollDown = () => {
    window.scrollBy({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-[40] flex flex-col gap-2 pointer-events-auto">
      <button
        onClick={handleScrollUp}
        aria-label="Scroll Up"
        className="w-9 h-9 border-[1.5px] border-black/15 rounded-lg bg-transparent flex items-center justify-center cursor-pointer transition-colors hover:bg-black/5 active:bg-black/10 shrink-0"
      >
        <ChevronUp size={16} className="text-[#111111] stroke-[2.5px]" />
      </button>
      <button
        onClick={handleScrollDown}
        aria-label="Scroll Down"
        className="w-9 h-9 border-[1.5px] border-black/15 rounded-lg bg-transparent flex items-center justify-center cursor-pointer transition-colors hover:bg-black/5 active:bg-black/10 shrink-0"
      >
        <ChevronDown size={16} className="text-[#111111] stroke-[2.5px]" />
      </button>
    </div>
  );
};
