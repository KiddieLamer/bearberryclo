import React, { useState } from "react";
import { MapPin, Sparkles, Heart, CreditCard, UserCheck } from "lucide-react";

interface NavbarProps {
  onCollectionClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onCollectionClick }) => {
  const [showAbout, setShowAbout] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-[50] bg-transparent py-[18px] px-8 flex items-center justify-between pointer-events-auto">
      <div className="flex items-center gap-[10px] cursor-pointer">
        <img
          src="https://i.pinimg.com/736x/45/31/40/4531403e3b8d31e5852e938e32d8bcc5.jpg"
          alt="BearBerry"
          className="w-7 h-7 rounded-full object-cover shrink-0"
        />
        <span className="font-heading text-[18px] font-semibold text-[#111111] tracking-tight">
          BearBerry
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onCollectionClick}
          className="font-heading text-[14px] font-medium text-[#111111] px-[14px] py-2 bg-transparent cursor-pointer hover:opacity-70 transition-opacity"
        >
          Collection
        </button>
        <button
          onClick={() => setShowAbout(true)}
          className="font-heading text-[14px] font-medium text-[#111111] px-[14px] py-2 bg-transparent cursor-pointer hover:opacity-70 transition-opacity"
        >
          About
        </button>
        <a
          href="https://s.shopee.co.id/1VxHBcAQkF"
          target="_blank"
          rel="noopener noreferrer"
          className="font-heading text-[14px] font-medium text-[#EE4D2D] px-[14px] py-2 bg-transparent cursor-pointer hover:opacity-70 transition-opacity no-underline"
        >
          Shopee
        </a>
        <a
          href="https://carousell.app.link/vwL68o9wr4b"
          target="_blank"
          rel="noopener noreferrer"
          className="font-heading text-[14px] font-medium text-[#FF2636] px-[14px] py-2 bg-transparent cursor-pointer hover:opacity-70 transition-opacity no-underline"
        >
          Carousell
        </a>
      </div>

      {/* About Modal */}
      <div
        className={`fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          showAbout ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setShowAbout(false)}
      >
        <div
          className={`relative w-full max-w-md mx-auto mt-24 rounded-[24px] shadow-xl transition-all duration-300 overflow-hidden ${
            showAbout ? "translate-y-0 opacity-100" : "-translate-y-8 opacity-0"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src="/about-bg.jpg"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
          />
          <div className="relative bg-[#F2F2F0]/95 px-8 py-10 flex flex-col items-center text-center">
            <button
              onClick={() => setShowAbout(false)}
              className="absolute top-4 right-4 w-8 h-8 bg-[#111111] text-white rounded-full flex items-center justify-center text-[16px] cursor-pointer hover:opacity-80 transition-opacity shadow-sm"
            >
              ×
            </button>

            <img
              src="https://i.pinimg.com/736x/45/31/40/4531403e3b8d31e5852e938e32d8bcc5.jpg"
              alt="BearBerry"
              className="w-14 h-14 rounded-full object-cover mb-4 shadow-md"
            />

            <span className="font-heading text-[20px] font-extrabold text-[#111111] leading-tight tracking-[-0.5px]">
              cute thrifted pieces,<br />
              <span className="text-[#DB619E]">always good quality</span>
            </span>

            <div className="w-full max-w-[240px] border-t border-black/10 my-5" />

            <div className="flex flex-col items-start gap-3 w-full max-w-[280px]">
              {[
                { text: "each piece is one-of-a-kind — once sold, it's gone", icon: Sparkles },
                { text: "shipping with love from ampera, south jakarta", icon: MapPin },
                { text: "preloved with love", icon: Heart },
                { text: "transfer only — price excludes shipping", icon: CreditCard },
                { text: "serious buyers only, please", icon: UserCheck },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="flex items-start gap-3 text-left">
                    <Icon size={14} className="text-[#DB619E] mt-[4px] shrink-0" />
                    <span className="font-body text-[13px] text-black/60 leading-relaxed">{item.text}</span>
                  </div>
                );
              })}
            </div>

            <div className="w-full max-w-[240px] border-t border-black/10 my-5" />

            <div className="flex items-center gap-1.5 font-body text-[12px] text-black/40">
              <MapPin size={12} />
              ampera, south jakarta
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
