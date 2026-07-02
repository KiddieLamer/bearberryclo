import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="relative w-full bg-black/60 px-16 py-32 flex flex-col items-center justify-center gap-8 overflow-hidden">
      <img
        src="/bear-bg.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-bottom opacity-40 pointer-events-none"
      />
      <div className="relative z-10 flex flex-col items-center gap-2">
        <span className="font-heading text-[18px] font-semibold text-white tracking-tight">
          BearBerry
        </span>
        <span className="font-body text-[13px] text-white/50">
          thrifted with love
        </span>
      </div>

      <div className="relative z-10 flex items-center gap-5">
        <a
          href="https://s.shopee.co.id/1VxHBcAQkF"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Shopee"
          className="opacity-70 hover:opacity-100 transition-opacity"
        >
          <img
            src="https://images.seeklogo.com/logo-png/53/2/shopee-logo-png_seeklogo-530807.png"
            alt="Shopee"
            className="w-7 h-7 object-contain"
          />
        </a>
        <a
          href="https://carousell.app.link/vwL68o9wr4b"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Carousell"
          className="opacity-70 hover:opacity-100 transition-opacity"
        >
          <img
            src="https://blog.carousell.com/property/wp-content/uploads/sites/7/2020/06/carousell-logo-icon-2019.png"
            alt="Carousell"
            className="w-7 h-7 object-contain"
          />
        </a>
      </div>

      <div className="relative z-10 font-body text-[12px] text-white/40">
        &copy; 2026 BearBerry. all preloved with care.
      </div>
    </footer>
  );
};
