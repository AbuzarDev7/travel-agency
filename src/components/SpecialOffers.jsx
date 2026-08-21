import React from "react";

export default function SpecialOffers() {
  const offers = [
    {
      id: 1,
      title: "ViP Dubai + Umrah Combo",
      price: "RS. 295,000",
      leftImg: "/madinah-nabawi.jpg",
      leftAlt: "Madinah Masjid an-Nabawi",
      rightImg:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
      rightAlt: "Dubai Skyline Burj Khalifa",
      waveD: "M 0 130 Q 150 180 300 110 T 600 135 T 900 80 T 1200 120",
    },
    {
      id: 2,
      title: "Turkey Umrah Combo",
      price: "RS. 425,000",
      leftImg: "/mecca-kaaba.jpg",
      leftAlt: "Mecca Kaaba",
      rightImg:
        "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80",
      rightAlt: "Turkey Istanbul Blue Mosque",
      waveD: "M 0 160 Q 150 20 300 160 T 600 190 T 900 70 T 1200 140",
    },
    {
      id: 3,
      title: "Baku + Umrah Combo",
      price: "RS. 355,000",
      leftImg: "/madinah-nabawi.jpg",
      leftAlt: "Madinah Masjid an-Nabawi",
      rightImg:
        "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?auto=format&fit=crop&w=800&q=80",
      rightAlt: "Baku Azerbaijan Flame Towers",
      waveD: "M 0 100 Q 200 210 450 120 T 900 60 T 1200 150",
    },
  ];

  return (
    <section className="relative w-full max-w-[1200px] mx-auto mt-8 mb-16 px-4 sm:px-6 bg-white overflow-visible">
      {/* =========================================================================
          SECTION HEADER
      ========================================================================= */}
      <div className="relative z-10 flex flex-col items-center text-center pt-6 mb-10">
        {/* Soft Greenish/Peach Watermark Badge shape behind title */}
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 z-0 pointer-events-none select-none opacity-80">
          <svg className="w-24 h-24 sm:w-28 sm:h-28" viewBox="0 0 100 100" fill="none">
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
              fill="#eefbe8"
            />
          </svg>
        </div>

        {/* Header Title */}
        <h2 className="relative z-10 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight flex items-center gap-2">
          <span className="text-[#0f172a]">Special</span>
          <span className="text-[#f97316]">Offer</span>
        </h2>
      </div>

      {/* =========================================================================
          SPECIAL OFFERS CARDS LIST (3 Stacked Combo Cards)
      ========================================================================= */}
      <div className="relative z-10 flex flex-col gap-7 sm:gap-8 w-full">
        {offers.map((offer) => (
          <div key={offer.id} className="relative w-full overflow-visible">
            {/* ── Foreground SVG Dashed Wave Track ── */}
            <div className="absolute inset-x-[-24px] sm:inset-x-[-64px] inset-y-0 pointer-events-none z-20 overflow-visible opacity-90">
              <svg
                className="w-full h-full"
                viewBox="0 0 1200 240"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d={offer.waveD}
                  stroke="white"
                  strokeWidth="4"
                  strokeDasharray="10 10"
                  strokeLinecap="round"
                  style={{ filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.45))" }}
                />
              </svg>
            </div>

            {/* ── Main Combo Card Container ── */}
            <div className="group relative z-10 w-full h-[180px] sm:h-[220px] md:h-[240px] rounded-[18px] sm:rounded-[22px] overflow-hidden border-2 border-[#38bdf8] bg-slate-900 shadow-[0_6px_24px_rgba(56,189,248,0.18)] transition-all duration-300 hover:shadow-[0_10px_32px_rgba(56,189,248,0.30)] hover:-translate-y-0.5 cursor-pointer">
              {/* Dual Image Split Container */}
              <div className="absolute inset-0 flex flex-row w-full h-full">
                {/* Left Half Image (Holy Mosque) */}
                <div className="relative w-1/2 h-full overflow-hidden">
                  <img
                    src={offer.leftImg}
                    alt={offer.leftAlt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Subtle Right Shadow / Gradient on Left half */}
                  <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/30 pointer-events-none" />
                </div>

                {/* Right Half Image (Destination Skyline) */}
                <div className="relative w-1/2 h-full overflow-hidden">
                  <img
                    src={offer.rightImg}
                    alt={offer.rightAlt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Subtle Left Shadow / Gradient on Right half */}
                  <div className="absolute inset-0 bg-gradient-to-l from-black/20 via-transparent to-black/30 pointer-events-none" />
                </div>
              </div>

              {/* Bottom Subtle Dark Bar for Contrast */}
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/60 to-transparent pointer-events-none z-10" />

              {/* ── Yellow / Gold Chamfered Price Ribbon Tag ── */}
              <div className="absolute bottom-2.5 sm:bottom-4 left-1/2 -translate-x-1/2 z-35 select-none w-[92%] sm:w-auto flex justify-center">
                <div
                  className="flex items-center justify-center gap-1.5 sm:gap-3 bg-[#eab308] hover:bg-[#facc15] text-[#0f172a] px-3 sm:px-8 py-1 sm:py-2 text-[10px] xs:text-[12px] sm:text-[14.5px] font-black tracking-wide shadow-lg transition-transform duration-200 group-hover:scale-105 whitespace-nowrap"
                  style={{
                    clipPath:
                      "polygon(8px 0%, calc(100% - 8px) 0%, 100% 50%, calc(100% - 8px) 100%, 8px 100%, 0% 50%)",
                  }}
                >
                  <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#0f172a] opacity-80" />
                  <span className="font-extrabold">{offer.price}</span>
                  <span className="text-[#0f172a]/30 font-normal">|</span>
                  <span className="font-bold">{offer.title}</span>
                  <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#0f172a] opacity-80" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
