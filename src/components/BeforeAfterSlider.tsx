import { useState, useRef } from "react";
import { motion } from "framer-motion";
import beforeAfterImage from "@/assets/before-after.jpg";

const BeforeAfterSlider = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  };

  const handleMouseDown = () => { isDragging.current = true; };
  const handleMouseUp = () => { isDragging.current = false; };
  const handleMouseMove = (e: React.MouseEvent) => { if (isDragging.current) handleMove(e.clientX); };
  const handleTouchMove = (e: React.TouchEvent) => { handleMove(e.touches[0].clientX); };

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden cursor-col-resize select-none border border-border shadow-card-hover"
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onTouchStart={handleMouseDown}
      onTouchEnd={handleMouseUp}
    >
      {/* After (full image - clean) */}
      <img
        src={beforeAfterImage}
        alt="After cleaning"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: "brightness(1.15) contrast(1.1) saturate(1.2)" }}
      />

      {/* Before (dirty overlay) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${sliderPos}%` }}
      >
        <img
          src={beforeAfterImage}
          alt="Before cleaning"
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            filter: "brightness(0.7) contrast(0.9) saturate(0.5) sepia(0.3)",
            width: containerRef.current ? `${containerRef.current.offsetWidth}px` : "100vw",
            maxWidth: "none",
          }}
        />
      </div>

      {/* Slider line */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-white/90 shadow-lg z-10"
        style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M7 4L3 10L7 16" stroke="hsl(215 60% 15%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M13 4L17 10L13 16" stroke="hsl(215 60% 15%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      {/* Labels */}
      <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-destructive/80 text-destructive-foreground text-xs font-bold backdrop-blur-sm z-20">
        BEFORE
      </span>
      <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-leaf/80 text-primary-foreground text-xs font-bold backdrop-blur-sm z-20">
        AFTER
      </span>
    </div>
  );
};

export default BeforeAfterSlider;