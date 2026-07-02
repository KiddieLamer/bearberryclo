import { useRef, useState } from "react";
import { Navbar } from "./components/Navbar";
import { ScrollCards } from "./components/ScrollCards";
import { ScrollIndicator } from "./components/ScrollIndicator";
import { HeroSection } from "./components/HeroSection";
import { ECommerceSection } from "./components/ECommerceSection";
import { ClassSection } from "./components/ClassSection";
import { Footer } from "./components/Footer";
import { CollectionPage } from "./components/CollectionPage";

function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [showCollection, setShowCollection] = useState(false);

  if (showCollection) {
    return (
      <>
        <Navbar onCollectionClick={() => setShowCollection(false)} />
        <CollectionPage onBack={() => setShowCollection(false)} />
      </>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen bg-[#F2F2F0] text-[#111111] overflow-x-hidden font-sans select-none"
    >
      {/* Background Layer: Soft Radial-Gradient Blur Blobs */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Blob 1 */}
        <div
          className="absolute w-[300px] h-[300px] rounded-full blur-[40px] pointer-events-none"
          style={{
            top: "5%",
            left: "8%",
            background: "radial-gradient(circle, rgba(180,180,180,0.12) 0%, transparent 70%)",
          }}
        />
        {/* Blob 2 */}
        <div
          className="absolute w-[250px] h-[250px] rounded-full blur-[40px] pointer-events-none"
          style={{
            top: "8%",
            right: "10%",
            background: "radial-gradient(circle, rgba(180,180,180,0.12) 0%, transparent 70%)",
          }}
        />
        {/* Blob 3 */}
        <div
          className="absolute w-[600px] h-[400px] rounded-full blur-[60px] pointer-events-none"
          style={{
            top: "30%",
            left: "50%",
            transform: "translateX(-50%)",
            background: "radial-gradient(circle, rgba(160,160,160,0.08) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Fixed Layout Components */}
      <Navbar onCollectionClick={() => setShowCollection(true)} />
      <ScrollIndicator />

      {/* Global Scroll Cards Overlay */}
      <ScrollCards containerRef={containerRef} />

      {/* Main Content Sections (One vertical scroll surface) */}
      <div className="relative w-full flex flex-col">
        <HeroSection onCollectionClick={() => setShowCollection(true)} />
        <ECommerceSection onCollectionClick={() => setShowCollection(true)} />
        <ClassSection onCollectionClick={() => setShowCollection(true)} />
        <Footer />
      </div>
    </div>
  );
}

export default App;
