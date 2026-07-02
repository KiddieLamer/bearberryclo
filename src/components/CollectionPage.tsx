import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import products from "../../products.json";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

interface Product {
  id: string;
  title: string;
  price: string;
  image: string;
  status: string;
}

const ITEMS_PER_PAGE = 20;

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const link = `https://id.carousell.com/p/${slugify(product.title)}-${product.id}/`;

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className={`group block bg-white rounded-[12px] overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.06)] hover:shadow-[0_6px_24px_rgba(0,0,0,0.10)] transition-all duration-300 no-underline ${
        product.status === "SOLD" ? "opacity-50" : ""
      }`}
    >
      <div className="aspect-[3/4] overflow-hidden bg-[#f5f5f5] relative">
        {product.status && (
          <span
            className={`absolute top-2 left-2 z-10 font-heading text-[10px] font-bold px-2 py-1 rounded-[6px] uppercase tracking-wide ${
              product.status === "SOLD"
                ? "bg-[#111111] text-white"
                : "bg-[#DB619E] text-white"
            }`}
          >
            {product.status}
          </span>
        )}
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>
      <div className="p-2.5 min-h-[68px] flex flex-col justify-between">
        <p className="font-body text-[11px] text-[#111111] leading-snug line-clamp-2">
          {product.title}
        </p>
        <p className={`font-body text-[13px] font-bold ${product.status === "SOLD" ? "text-black/30" : "text-[#DB619E]"}`}>
          {product.price}
        </p>
      </div>
    </a>
  );
};

interface CollectionPageProps {
  onBack: () => void;
}

const NAVBAR_HEIGHT = 60;

export const CollectionPage: React.FC<CollectionPageProps> = ({ onBack }) => {
  const data = products as Product[];
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);
  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const currentItems = data.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="relative min-h-screen bg-[#F2F2F0] pt-16">
      <div
        className="sticky z-10 bg-[#F2F2F0]/80 backdrop-blur-md px-6 py-4 flex items-center gap-4 border-b border-black/5"
        style={{ top: NAVBAR_HEIGHT }}
      >
        <button
          onClick={onBack}
          className="font-heading text-[14px] font-medium text-[#111111] bg-transparent cursor-pointer hover:opacity-70 transition-opacity"
        >
          &larr; Home
        </button>
        <span className="font-heading text-[16px] font-semibold text-[#111111] tracking-tight">
          Collection
        </span>
        <span className="font-body text-[12px] text-black/40">
          {data.length} items
        </span>
      </div>

        <div className="px-3 sm:px-4 pb-12 pt-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 sm:gap-3"
          >
            {currentItems.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.03, ease: "easeOut" }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-8">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="font-heading text-[13px] font-medium text-[#111111] px-4 py-2 rounded-[8px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] cursor-pointer hover:opacity-70 transition-opacity disabled:opacity-30 disabled:cursor-default"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`font-heading text-[13px] font-medium w-9 h-9 rounded-[8px] cursor-pointer transition-all ${
                  p === page
                    ? "bg-[#DB619E] text-white shadow-[0_2px_8px_rgba(219,97,158,0.3)]"
                    : "bg-white text-[#111111] shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:opacity-70"
                }`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="font-heading text-[13px] font-medium text-[#111111] px-4 py-2 rounded-[8px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] cursor-pointer hover:opacity-70 transition-opacity disabled:opacity-30 disabled:cursor-default"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
