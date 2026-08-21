import React, { useEffect, useState } from "react";

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    "/src/assets/hero-1.jpg",
    "/src/assets/hero-2.jpg",
    "/src/assets/hero-3.jpg",
  ];

  // Auto Slider
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="relative w-full max-w-[1200px] h-[528px] mx-auto mt-6 px-4 sm:px-6 overflow-visible">
      {/* SVG ClipPath Defs for Bottom-Left Cutout Notch Curve */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id="travelHeroClip" clipPathUnits="objectBoundingBox">
            <path
              d="
                M 0.035 0
                C 0.015 0 0 0.018 0 0.045
                L 0 0.76
                C 0 0.79 0.015 0.81 0.04 0.81
                L 0.165 0.81
                C 0.185 0.81 0.20 0.83 0.215 0.865
                L 0.245 0.955
                C 0.258 0.985 0.275 1.0 0.30 1.0
                L 0.965 1.0
                C 0.985 1.0 1 0.982 1 0.955
                L 1 0.045
                C 1 0.018 0.985 0 0.965 0
                Z
              "
            />
          </clipPath>
        </defs>
      </svg>

      {/* Main Hero Slider Container with Custom Clip Path */}
      <div
        className="
          relative
          w-full
          h-full
          overflow-hidden
          bg-white
          rounded-[30px]
          shadow-[0_8px_25px_rgba(0,0,0,0.10)]
          [clip-path:url(#travelHeroClip)]
          [-webkit-clip-path:url(#travelHeroClip)]
        "
      >
        {/* Slides Background Images */}
        {slides.map((slide, index) => (
          <div
            key={slide}
            className={`
              absolute
              inset-0
              bg-cover
              bg-center
              transition-all
              duration-[1000ms]
              ease-in-out
              ${activeSlide === index ? "opacity-100 scale-100" : "opacity-0 scale-[1.03]"}
            `}
            style={{
              backgroundImage: `url(${slide})`,
              backgroundPosition: "center center",
            }}
          />
        ))}

        {/* Gradient Blue Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#075985]/35 via-[#0284c7]/10 to-transparent z-10 pointer-events-none" />

        {/* Subtitle */}
        <h2 className="absolute left-[132px] top-[196px] text-white text-[30px] leading-none font-extrabold tracking-[-0.5px] drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)] z-20">
          Your Trusted Air
        </h2>

        {/* Orange Ticketing Banner */}
        <div className="absolute left-0 top-[242px] w-[610px] h-[65px] z-20 pointer-events-none">
          <div className="absolute left-0 top-[5px] w-[132px] h-[6px] bg-[#f97316]/70" />
          <div className="absolute left-0 top-[40px] w-[62px] h-[3px] bg-[#f97316]/55" />
          <div className="absolute left-[132px] top-0 h-[56px] bg-[#f97316] px-[18px] flex items-center">
            <h1 className="text-white text-[38px] leading-[42px] font-black tracking-[-1px] whitespace-nowrap">
              TICKETING PARTNER
            </h1>
          </div>
        </div>

        {/* Yellow Business Travel Tag */}
        <div className="absolute left-[140px] top-[310px] z-20">
          <div className="relative inline-flex items-center h-[58px] bg-[#facc15] text-[#173b82] px-[27px] pl-[42px] pr-[30px] rounded-r-[4px] rotate-[3deg] shadow-[0_4px_7px_rgba(0,0,0,0.12)]">
            <span className="absolute left-0 top-0 bottom-0 w-[25px] -translate-x-[99%] bg-[#facc15] [clip-path:polygon(100%_0,0_50%,100%_100%)]" />
            <span className="absolute left-[10px] top-1/2 -translate-y-1/2 w-[12px] h-[12px] rounded-full bg-[#3b82f6]" />
            <span className="text-[15px] font-black tracking-[0.3px] whitespace-nowrap">
              SEAMLESS BUSINESS TRAVEL SOLUTION
            </span>
          </div>
        </div>

        {/* Dashed White Curve Line connecting directly into yellow tag's blue hole */}
        <svg
          className="absolute left-0 top-[260px] w-[200px] h-[120px] pointer-events-none z-20"
          viewBox="0 0 200 120"
          fill="none"
        >
          <path
            d="M 0 32 C 30 55 65 58 95 38 C 118 22 135 38 152 75"
            stroke="white"
            strokeWidth="2.5"
            strokeDasharray="6 6"
            strokeLinecap="round"
            opacity="0.95"
          />
        </svg>
      </div>

      {/* Slider Indicators */}
      <div className="absolute z-30 bottom-[14px] left-1/2 -translate-x-1/2 flex items-center gap-[4px]">
        {[0, 1, 2].map((index) => (
          <button
            key={index}
            onClick={() => setActiveSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-[8px] rounded-full transition-all duration-300 ${
              activeSlide === index
                ? index === 2
                  ? "w-[40px] bg-[#f97316]"
                  : "w-[9px] bg-[#f97316]"
                : "w-[9px] bg-white/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
}