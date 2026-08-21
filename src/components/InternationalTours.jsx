import React from "react";

export default function InternationalTours() {
  const tours = [
    {
      name: "Malaysia",
      price: "PKR 145,000",
      days: "5 Days",
      flag: "my",
      image: "https://images.unsplash.com/photo-1601042879364-f3947d3f9c16?auto=format&fit=crop&w=600&h=450&q=80",
    },
    {
      name: "Turkey",
      price: "PKR 185,000",
      days: "6 Days",
      flag: "tr",
      image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=600&h=450&q=80",
    },
    {
      name: "Azerbaijan",
      price: "PKR 120,000",
      days: "5 Days",
      flag: "az",
      image: "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?auto=format&fit=crop&w=600&h=450&q=80",
    },
    {
      name: "Singapore",
      price: "PKR 165,000",
      days: "7 Days",
      flag: "sg",
      image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=600&h=450&q=80",
    },
    {
      name: "Indonesia",
      price: "PKR 135,000",
      days: "5 Days",
      flag: "id",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&h=450&q=80",
    },
    {
      name: "Thailand",
      price: "PKR 95,000",
      days: "8 Days",
      flag: "th",
      image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=600&h=450&q=80",
    },
    {
      name: "UK",
      price: "PKR 245,000",
      days: "6 Days",
      flag: "gb",
      image: "https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=600&h=450&q=80",
    },
    {
      name: "Dubai",
      price: "PKR 115,000",
      days: "5 Days",
      flag: "ae",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&h=450&q=80",
    },
  ];

  return (
    <section className="relative w-full max-w-[1200px] mx-auto mt-6 mb-16 px-4 sm:px-6 bg-white overflow-visible">
      
      {/* Clip path definition for the card notch shape (mirrored bottom-left) */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id="intlCardClip" clipPathUnits="objectBoundingBox">
            <path
              d="M 0.08 0
                 H 0.92
                 C 0.96 0 1 0.03 1 0.08
                 V 0.92
                 C 1 0.97 0.96 1 0.92 1
                 H 0.31
                 C 0.27 1 0.24 0.97 0.24 0.93
                 V 0.92
                 C 0.24 0.89 0.21 0.88 0.17 0.88
                 H 0.08
                 C 0.04 0.88 0 0.85 0 0.80
                 V 0.08
                 C 0 0.03 0.04 0 0.08 0
                 Z"
            />
          </clipPath>
        </defs>
      </svg>

      {/* =========================================================================
          BACKGROUND WATERMARK GLOWS & CLOUDS (matching the design screenshot)
      ========================================================================= */}
      
      {/* 1. Faint Pink Glow Accent on Left */}
      <div className="absolute top-1/4 -left-12 w-[180px] h-[180px] rounded-full bg-rose-100/30 blur-3xl pointer-events-none select-none z-0" />
      
      {/* 2. Faint Blue/Teal Glow Accent on Right */}
      <div className="absolute top-1/3 -right-12 w-[180px] h-[180px] rounded-full bg-sky-100/30 blur-3xl pointer-events-none select-none z-0" />

      {/* 3. Subtle Cloud Watermark Top-Left */}
      <div className="absolute top-4 left-6 opacity-15 pointer-events-none select-none z-0">
        <svg className="w-16 h-10 text-slate-300" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
        </svg>
      </div>

      {/* 4. Subtle Cloud Watermark Top-Right */}
      <div className="absolute top-8 right-12 opacity-15 pointer-events-none select-none z-0">
        <svg className="w-20 h-12 text-slate-300" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
        </svg>
      </div>

      {/* =========================================================================
          HEADER: Centered Pin + Title + Subtitle
      ========================================================================= */}
      <div className="relative z-10 flex flex-col items-center text-center pt-8 mb-10">
        
        {/* Stylized Location Pin Logo (slightly smaller) */}
        <div className="mb-3 transform hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-md">
          <svg width="38" height="43" viewBox="0 0 46 52" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="pinShadow2" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#000000" stopOpacity="0.25"/>
                <stop offset="100%" stopColor="#000000" stopOpacity="0"/>
              </radialGradient>
              <linearGradient id="pinGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f97316"/>
                <stop offset="100%" stopColor="#ea580c"/>
              </linearGradient>
              <linearGradient id="innerCircleGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff"/>
                <stop offset="100%" stopColor="#ffedd5"/>
              </linearGradient>
            </defs>
            <ellipse cx="23" cy="49" rx="12" ry="3" fill="url(#pinShadow2)" />
            <path 
              d="M23 2C11.4 2 2 11.4 2 23C2 35.6 23 48 23 48C23 48 44 35.6 44 23C44 11.4 34.6 2 23 2Z" 
              fill="url(#pinGrad2)" 
              stroke="#fff"
              strokeWidth="1.5"
            />
            <circle cx="23" cy="21" r="7" fill="url(#innerCircleGrad2)" />
          </svg>
        </div>

        {/* Heading: International Tour */}
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1e293b] leading-tight">
          International <span className="text-[#f97316]">Tour</span>
        </h2>
        
        {/* Subheading */}
        <p className="text-slate-400 text-xs sm:text-sm font-semibold mt-2.5 max-w-xl mx-auto uppercase tracking-wider">
          Explore the World For Yourself
        </p>
      </div>

      {/* =========================================================================
          8 CARDS GRID: 4 columns on desktop, responsive stack
      ========================================================================= */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-6 w-full">
        {tours.map((tour, idx) => (
          <div
            key={idx}
            className="group relative flex flex-col h-[278px] transition-transform duration-300 hover:-translate-y-1.5 cursor-pointer overflow-hidden shadow-sm"
            style={{
              clipPath: "url(#intlCardClip)",
              WebkitClipPath: "url(#intlCardClip)",
            }}
          >
            {/* Card Background / Border SVG Overlay (mirrored bottom-left notch) */}
            <svg 
              className="absolute inset-0 w-full h-full pointer-events-none z-25" 
              viewBox="0 0 100 100" 
              preserveAspectRatio="none"
            >
              <path
                d="M 8 0
                   H 92
                   C 96 0 100 3 100 8
                   V 92
                   C 100 97 96 100 92 100
                   H 31
                   C 27 100 24 97 24 93
                   V 92
                   C 24 89 21 88 17 88
                   H 8
                   C 4 88 0 85 0 80
                   V 8
                   C 0 3 4 0 8 0
                   Z"
                fill="none"
                stroke="#ffe4e6" // Soft coral/peach border
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {/* Background Full-bleed Image */}
            <img
              src={tour.image}
              alt={tour.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              loading="lazy"
            />

            {/* Premium Dark Gradient Overlay at the bottom half to enhance text contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent z-10 pointer-events-none" />

            {/* Top-Left: Tour Duration Days Badge */}
            <div className="absolute top-3.5 left-3.5 z-20 bg-black/55 text-white text-[11px] font-black tracking-[0.2px] px-3 py-1.5 rounded-full backdrop-blur-[2px] shadow-sm border border-white/10 uppercase">
              {tour.days}
            </div>

            {/* Bottom-Left: Content (placed safely above the bottom-left notch) */}
            <div className="absolute bottom-[36px] left-[15px] z-20 flex flex-col gap-0.5 pointer-events-none select-none">
              <span className="text-[17px] font-black text-white leading-none tracking-tight drop-shadow-[0_1.5px_3px_rgba(0,0,0,0.8)] uppercase">
                {tour.name}
              </span>
              <span className="text-[12.5px] font-bold text-[#facc15] leading-none tracking-wide drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                {tour.price}
              </span>
            </div>

            {/* Bottom-Right: Flag Badge */}
            <div className="absolute bottom-[16px] right-[16px] z-20 flex items-center justify-center bg-white/10 p-[2px] rounded border border-white/20 shadow-md backdrop-blur-[1px]">
              <img
                src={`https://flagcdn.com/w40/${tour.flag}.png`}
                alt={`${tour.name} flag`}
                className="w-[18px] h-[11px] object-cover rounded-[1px]"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}
