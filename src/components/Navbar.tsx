import React from "react";
import { User, Settings } from "lucide-react";

export const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-[50] bg-transparent py-[18px] px-8 flex items-center justify-between pointer-events-auto">
      {/* Left Group: Logo and Wordmark */}
      <div className="flex items-center gap-[10px] cursor-pointer">
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0"
        >
          {/* Back Parallelogram Shape (Full Opacity) */}
          <polygon
            points="10,4 22,4 16,16 4,16"
            fill="#4ECDC4"
          />
          {/* Front Parallelogram Shape (0.85 Opacity, offset down/right) */}
          <polygon
            points="14,8 26,8 20,20 8,20"
            fill="#4ECDC4"
            fillOpacity="0.85"
          />
        </svg>
        <span className="font-heading text-[18px] font-semibold text-[#111111] tracking-tight">
          Pallet Ross
        </span>
      </div>

      {/* Center Group: Navigation Buttons */}
      <div className="flex items-center">
        <button className="font-heading text-[14px] font-medium text-[#111111] px-[14px] py-2 bg-transparent cursor-pointer hover:opacity-70 transition-opacity">
          Get Started
        </button>
        <button className="font-heading text-[14px] font-medium text-[#111111] px-[14px] py-2 bg-transparent cursor-pointer hover:opacity-70 transition-opacity flex items-center">
          <span className="w-[14px] h-[14px] rounded-full bg-[#4ECDC4] mr-[6px] shrink-0 inline-block" />
          Create strategy
        </button>
        <button className="font-heading text-[14px] font-medium text-[#111111] px-[14px] py-2 bg-transparent cursor-pointer hover:opacity-70 transition-opacity">
          Pricing
        </button>
        <button className="font-heading text-[14px] font-medium text-[#111111] px-[14px] py-2 bg-transparent cursor-pointer hover:opacity-70 transition-opacity">
          Contact
        </button>
        <button className="font-heading text-[14px] font-medium text-[#111111] px-[14px] py-2 bg-transparent cursor-pointer hover:opacity-70 transition-opacity">
          Solution
        </button>
        <button className="font-heading text-[14px] font-medium text-[#111111] px-[14px] py-2 bg-transparent cursor-pointer hover:opacity-70 transition-opacity">
          E-Commerce
        </button>
      </div>

      {/* Right Group: Icon Buttons */}
      <div className="flex items-center gap-1">
        <button 
          aria-label="User profile"
          className="p-2 text-[#111111] bg-transparent cursor-pointer hover:bg-black/5 rounded-full transition-colors shrink-0 flex items-center justify-center"
        >
          <User size={20} className="stroke-[2px]" />
        </button>
        <button 
          aria-label="Settings"
          className="p-2 text-[#111111] bg-transparent cursor-pointer hover:bg-black/5 rounded-full transition-colors shrink-0 flex items-center justify-center"
        >
          <Settings size={20} className="stroke-[2px]" />
        </button>
      </div>
    </nav>
  );
};
