import React from "react";

export default function Destinations() {
  const destinations = [
    {
      name: "Australia",
      price: "PKR 75,000",
      flag: "au",
      image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=600&h=450&q=80",
    },
    {
      name: "Thailand",
      price: "PKR 18,000",
      flag: "th",
      image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=600&h=450&q=80",
    },
    {
      name: "Malaysia Evisa",
      price: "PKR 14,500",
      flag: "my",
      image: "https://images.unsplash.com/photo-1601042879364-f3947d3f9c16?auto=format&fit=crop&w=600&h=450&q=80",
    },
    {
      name: "Singapore",
      price: "PKR 12,500",
      flag: "sg",
      image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=600&h=450&q=80",
    },
    {
      name: "Azerbaijan",
      price: "PKR 12,000",
      flag: "az",
      image: "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?auto=format&fit=crop&w=600&h=450&q=80",
    },
    {
      name: "Turkey",
      price: "PKR 58,000",
      flag: "tr",
      image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=600&h=450&q=80",
    },
    {
      name: "UK",
      price: "PKR 65,000",
      flag: "gb",
      image: "https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=600&h=450&q=80",
    },
    {
      name: "Indonesia",
      price: "PKR 25,000",
      flag: "id",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&h=450&q=80",
    },
    {
      name: "USA",
      price: "PKR 75,000",
      flag: "us",
      image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=600&h=450&q=80",
    },
    {
      name: "Italy",
      price: "PKR 55,000",
      flag: "it",
      image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=600&h=450&q=80",
    },
  ];

  return (
    <section className="relative w-full max-w-[1120px] mx-auto mt-6 mb-16 px-4 sm:px-6 bg-white overflow-visible">
      
      {/* Clip path definition for the card notch shape */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id="destCardClip" clipPathUnits="objectBoundingBox">
            <path
              d="M 0.08 0
                 H 0.92
                 C 0.96 0 1 0.03 1 0.08
                 V 0.85
                 C 1 0.88 0.97 0.89 0.93 0.89
                 H 0.80
                 C 0.77 0.89 0.76 0.90 0.76 0.93
                 V 0.96
                 C 0.76 0.98 0.73 1 0.69 1
                 H 0.08
                 C 0.03 1 0 0.97 0 0.92
                 V 0.08
                 C 0 0.03 0.03 0 0.08 0
                 Z"
            />
          </clipPath>
        </defs>
      </svg>

      {/* =========================================================================
          BACKGROUND ACCENTS (Grid pattern & Faint peach tab shape)
      ========================================================================= */}
      
      {/* 1. Subtle Line Grid Pattern behind header */}
      <div 
        className="absolute inset-x-0 top-0 h-[220px] opacity-75 pointer-events-none select-none z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(249, 115, 22, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(249, 115, 22, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: "20px 20px",
          backgroundPosition: "center top",
          maskImage: "radial-gradient(circle at center top, black 40%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(circle at center top, black 40%, transparent 100%)",
        }}
      />

      {/* 2. Soft Peach Shape (Behind title matching style in user screenshot) */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 z-0 pointer-events-none select-none opacity-80">
        <svg className="w-24 h-24" viewBox="0 0 100 100" fill="none">
          <path
            d="M 30 10 
               H 80 
               A 12 12 0 0 1 92 22 
               V 80 
               A 12 12 0 0 1 80 92 
               H 20 
               A 12 12 0 0 1 8 80 
               V 40 
               A 12 12 0 0 1 20 28 
               H 30 
               Z"
            fill="#fff0eb"
          />
        </svg>
      </div>

      {/* =========================================================================
          HEADER: Center 3D Location Pin + Title + Subtitle
      ========================================================================= */}
      <div className="relative z-10 flex flex-col items-center text-center pt-8 mb-10">
        
        {/* Stylized Teardrop Location Pin Logo */}
        <div className="mb-4 transform hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-md">
          <svg width="46" height="52" viewBox="0 0 46 52" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="pinShadow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#000000" stopOpacity="0.25"/>
                <stop offset="100%" stopColor="#000000" stopOpacity="0"/>
              </radialGradient>
              <linearGradient id="pinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f97316"/> {/* Vivid Orange */}
                <stop offset="100%" stopColor="#ea580c"/> {/* Darker Orange */}
              </linearGradient>
              <linearGradient id="innerCircleGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff"/>
                <stop offset="100%" stopColor="#ffedd5"/>
              </linearGradient>
            </defs>
            {/* Soft Shadow below pin */}
            <ellipse cx="23" cy="49" rx="12" ry="3" fill="url(#pinShadow)" />
            
            {/* Main Location Teardrop */}
            <path 
              d="M23 2C11.4 2 2 11.4 2 23C2 35.6 23 48 23 48C23 48 44 35.6 44 23C44 11.4 34.6 2 23 2Z" 
              fill="url(#pinGrad)" 
              stroke="#fff"
              strokeWidth="1.5"
            />
            {/* Inner Glowing White/Cream Circle */}
            <circle cx="23" cy="21" r="7" fill="url(#innerCircleGrad)" />
          </svg>
        </div>

        {/* Heading: Modern & Beautiful */}
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1e293b] leading-tight">
          Modern &amp; <span className="text-[#f97316]">Beautiful</span>
        </h2>
        
        {/* Subheading */}
        <p className="text-slate-400 text-xs sm:text-sm font-semibold mt-2.5 max-w-xl mx-auto uppercase tracking-wider">
          Explore the World For Yourself
        </p>
      </div>

      {/* =========================================================================
          DESTINATIONS GRID (5 columns on desktop, 1-3 on smaller devices)
      ========================================================================= */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-5 gap-y-6 w-full">
        {destinations.map((dest, idx) => (
          <div
            key={idx}
            className="group relative flex flex-col bg-white h-[264px] transition-transform duration-300 hover:-translate-y-1.5 cursor-pointer"
            style={{
              clipPath: "url(#destCardClip)",
              WebkitClipPath: "url(#destCardClip)",
            }}
          >
            {/* Card Background / Border SVG Overlay to draw crisp notched outline */}
            <svg 
              className="absolute inset-0 w-full h-full pointer-events-none z-20" 
              viewBox="0 0 100 100" 
              preserveAspectRatio="none"
            >
              <path
                d="M 8 0
                   H 92
                   C 96 0 100 3 100 8
                   V 85
                   C 100 88 97 89 93 89
                   H 80
                   C 77 89 76 90 76 93
                   V 96
                   C 76 98 73 100 69 100
                   H 8
                   C 3 100 0 97 0 92
                   V 8
                   C 0 3 3 0 8 0
                   Z"
                fill="none"
                stroke="#ffe4e6" // Very soft coral/peach border matching custom elements
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {/* Upper Section: Image Container */}
            <div className="relative h-[162px] w-full overflow-hidden bg-slate-100">
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                loading="lazy"
              />
              {/* Soft overlay gradient on the image bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Lower Section: Card Details */}
            <div className="flex flex-col justify-between flex-grow p-3 bg-white z-10">
              
              {/* Top Row of Details: Name & Flag */}
              <div className="flex items-center justify-between gap-1">
                <span className="text-[14.5px] font-bold text-slate-800 tracking-tight leading-tight truncate group-hover:text-[#f97316] transition-colors duration-200">
                  {dest.name}
                </span>
                
                {/* Flag Badge Container */}
                <div className="flex-shrink-0 flex items-center justify-center bg-slate-50 p-[2px] rounded border border-slate-100 shadow-sm">
                  <img
                    src={`https://flagcdn.com/w40/${dest.flag}.png`}
                    alt={`${dest.name} flag`}
                    className="w-[18px] h-[11px] object-cover rounded-[1px]"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                </div>
              </div>

              {/* Bottom Row of Details: Price */}
              <div className="mb-[14px]">
                <span className="text-[13px] font-extrabold text-[#f97316] tracking-tight">
                  {dest.price}
                </span>
              </div>

            </div>

          </div>
        ))}
      </div>

    </section>
  );
}
