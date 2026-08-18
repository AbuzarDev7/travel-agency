import React, { useState, useEffect } from 'react';

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    '/src/assets/hero-1.jpg',
    '/src/assets/hero-2.jpg',
    '/src/assets/hero-3.jpg'
  ];

  // Auto-play the slider slides every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="relative w-full max-w-[1200px] mx-auto px-6 md:px-16 h-[540px] md:h-[580px] flex flex-col justify-center overflow-hidden bg-white">
      {/* =========================================================
          HERO CLIP - EXACT GREEN MARKING PATH TRACING
      ========================================================== */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id="hero-clip-shape" clipPathUnits="objectBoundingBox">
            <path
              d="
                M 0.03 0
                C 0.013 0 0 0.013 0 0.03
                L 0 0.80
                C 0 0.83 0.012 0.85 0.035 0.85
                L 0.065 0.85
                C 0.08 0.85 0.095 0.865 0.11 0.89
                L 0.16 0.95
                C 0.175 0.97 0.195 1.0 0.23 1.0
                L 0.970 1
                C 0.987 1 1 0.987 1 0.970
                L 1 0.030
                C 1 0.013 0.987 0 0.970 0
                Z
              "
            />
          </clipPath>
        </defs>
      </svg>

      {/* =========================================================
          HERO IMAGE SLIDER WITH CLIP PATH
      ========================================================== */}
      <div 
        className="
          absolute
          inset-x-6
          md:inset-x-0
          inset-y-0
          overflow-hidden
          shadow-2xl
          z-0
          rounded-t-[36px]
          rounded-br-[36px]
          bg-white
          [clip-path:url(#hero-clip-shape)]
          [-webkit-clip-path:url(#hero-clip-shape)]
        "
      >
        {/* Background Images Slider */}
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`
              absolute
              inset-0
              bg-cover
              bg-center
              transition-all
              duration-1000
              ease-in-out
              ${
                index === activeSlide
                  ? 'opacity-100 scale-100'
                  : 'opacity-0 scale-105'
              }
            `}
            style={{ 
              backgroundImage: `url(${slide})`,
              backgroundPosition: 'center 35%'
            }}
          />
        ))}

        {/* Dark Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-sky-900/60 via-sky-800/20 to-transparent z-10" />
      </div>

      {/* =========================================================
          HERO CONTENT OVERLAYS
      ========================================================== */}
      <div className="relative z-20 flex flex-col items-start max-w-xl pl-4 md:pl-0">
        {/* Subtitle */}
        <h2 className="text-white text-2xl md:text-[34px] font-extrabold tracking-tight mb-2 drop-shadow-md select-none">
          Your Trusted Air
        </h2>

        {/* Orange Ticketing Partner Banner */}
        <div className="relative flex items-center mb-5 w-full">
          <div className="absolute left-[-80px] right-[55%] h-6 border-y-[3.5px] border-[#f97316] opacity-90 z-0 pointer-events-none" />

          <div className="bg-[#f97316] text-white text-3xl md:text-[40px] font-black tracking-wide py-2.5 px-6 md:py-3.5 md:px-8 rounded-r-md shadow-lg shadow-orange-500/20 relative z-10 select-none">
            <h1>TICKETING PARTNER</h1>
          </div>
        </div>

        {/* Yellow Ticket Luggage Tag */}
        <div className="mt-1 pl-4 md:pl-8">
          <div className="bg-[#facc15] text-[#1e3a8a] text-xs md:text-[14.5px] font-black tracking-wider py-3 px-6 pl-11 rounded-r-md rotate-[-2.5deg] shadow-lg shadow-yellow-500/20 relative inline-flex items-center gap-2 select-none">
            {/* Tag point cutout detail */}
            <div className="absolute left-0 top-0 bottom-0 w-4 bg-[#facc15] -translate-x-[99%] [clip-path:polygon(100%_0,_0_50%,_100%_100%)]" />
            {/* Thread hole detail */}
            <span className="absolute left-3.5 w-3.5 h-3.5 bg-white rounded-full shadow-inner" />
            
            <span className="relative z-10">SEAMLESS BUSINESS TRAVEL SOLUTION</span>
          </div>
        </div>

        {/* Dashed White Curve Loop */}
        <div className="absolute bottom-[-140px] left-[-10px] w-64 opacity-60 pointer-events-none hidden md:block">
          <svg className="w-full h-auto" viewBox="0 0 200 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path 
              d="M 10 40 C 60 70, 90 10, 140 40 C 190 70, 210 10, 260 40" 
              stroke="#ffffff" 
              strokeWidth="2.5" 
              strokeDasharray="6, 6" 
              fill="none" 
            />
          </svg>
        </div>
      </div>

      {/* =========================================================
          SLIDER INDICATORS
      ========================================================== */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2.5 z-30">
        <button
          onClick={() => setActiveSlide(0)}
          className={`h-2.5 rounded-full transition-all duration-300 ${
            activeSlide === 0 ? 'bg-[#f97316] w-2.5' : 'bg-white/40 hover:bg-white/60 w-2.5'
          }`}
          aria-label="Go to slide 1"
        />
        <button
          onClick={() => setActiveSlide(1)}
          className={`h-2.5 rounded-full transition-all duration-300 ${
            activeSlide === 1 ? 'bg-[#f97316] w-2.5' : 'bg-white/40 hover:bg-white/60 w-2.5'
          }`}
          aria-label="Go to slide 2"
        />
        <button
          onClick={() => setActiveSlide(2)}
          className={`h-2.5 rounded-full transition-all duration-300 ${
            activeSlide === 2 ? 'bg-[#f97316] w-10' : 'bg-white/40 hover:bg-white/60 w-8'
          }`}
          aria-label="Go to slide 3"
        />
      </div>
    </section>
  );
}
