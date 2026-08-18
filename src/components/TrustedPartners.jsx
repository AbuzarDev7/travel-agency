import React, { useState } from "react";

export default function TrustedPartners() {
  const [showTooltip, setShowTooltip] = useState(false);

  // WhatsApp click handler
  const handleWhatsAppClick = () => {
    const phoneNumber = "923000000000"; // Replace with actual WhatsApp number
    const message = encodeURIComponent("Hello! I would like to inquire about travel packages.");
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <section className="relative w-full max-w-[1120px] mx-auto mt-4 mb-10 px-4 sm:px-6 bg-white overflow-hidden">
      
      {/* =========================================================================
          BACKGROUND WATERMARK ACCENTS (Exact Match to Home (1).png)
      ========================================================================= */}
      
      {/* 1. Soft Orange/Peach Badge Shape (Behind "Partners" text matching exact pink drawn outline) */}
      <div className="absolute top-1 right-12 sm:right-24 md:right-36 z-0 pointer-events-none select-none">
        <svg className="w-32 h-32 sm:w-40 sm:h-40" viewBox="0 0 140 140" fill="none">
          <path
            d="M 46 15 
               H 112 
               A 16 16 0 0 1 128 31 
               V 112 
               A 16 16 0 0 1 112 128 
               H 31 
               A 16 16 0 0 1 15 112 
               V 56 
               A 16 16 0 0 1 31 40 
               H 46 
               Z"
            fill="#fff0eb"
          />
        </svg>
      </div>

      {/* 2. Thick Dashed Capsule Snake Path Track (Matching 9 Pink Segment Marks Exactly) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0 select-none opacity-90"
        viewBox="0 0 1120 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Main Thick Dashed Capsule Snake Path */}
        <path
          d="M 65 -15 C 60 70, 65 140, 100 195 C 130 240, 220 270, 280 240 C 330 210, 380 80, 470 20 C 530 20, 570 80, 570 165 C 570 225, 540 260, 520 355"
          stroke="#f1f5f9"
          strokeWidth="38"
          strokeDasharray="36 68"
          strokeLinecap="round"
          fill="none"
        />
        {/* Secondary Right Side Dashed Watermark Path */}
        <path
          d="M 720 120 C 760 180, 750 250, 710 340"
          stroke="#f1f5f9"
          strokeWidth="38"
          strokeDasharray="36 68"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />
      </svg>

      {/* =========================================================================
          WHATSAPP FLOATING BUTTON (Top Right of Section)
      ========================================================================= */}
      <div className="absolute top-2 right-2 sm:top-4 sm:right-4 z-20">
        <div className="relative flex items-center justify-center">
          {/* Tooltip on Hover */}
          {showTooltip && (
            <div className="absolute right-full mr-3 whitespace-nowrap bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-md animate-fade-in transition-opacity pointer-events-none">
              Chat on WhatsApp
              <div className="absolute top-1/2 -right-1 -translate-y-1/2 border-y-4 border-y-transparent border-l-4 border-l-slate-900" />
            </div>
          )}

          {/* Glowing Pulse Ring */}
          <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-25 animate-ping" />

          {/* WhatsApp Icon Button */}
          <button
            onClick={handleWhatsAppClick}
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            aria-label="Chat with us on WhatsApp"
            className="relative bg-[#25D366] hover:bg-[#20ba59] text-white p-3 sm:p-3.5 rounded-full shadow-md hover:shadow-lg transform hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center cursor-pointer"
          >
            <svg className="w-6 h-6 sm:w-7 sm:h-7 fill-current" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
            </svg>
          </button>
        </div>
      </div>

      {/* =========================================================================
          HEADER CONTENT
      ========================================================================= */}
      <div className="text-center relative z-10 max-w-3xl mx-auto pt-8 mb-10 sm:mb-12">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#1e293b] leading-tight">
          <span className="text-[#f97316]">Our Trusted</span> Partners
        </h2>
        <p className="text-slate-500 text-xs sm:text-sm md:text-base font-medium mt-3 max-w-xl mx-auto leading-relaxed px-2">
          Pakistan's Most prestigious consumer Choice Award Wining Travel Agency &amp; Tour operator.
        </p>
      </div>

      {/* =========================================================================
          PARTNERS LOGOS (Single Horizontal Row Across Bottom)
      ========================================================================= */}
      <div className="relative z-10 flex flex-nowrap items-center justify-between gap-3 sm:gap-5 md:gap-8 w-full px-1 pt-4 pb-6 overflow-x-auto md:overflow-visible no-scrollbar">
        
        {/* Logo 1: Consumer Choice Award (Icon Left, Text Right) */}
        <div className="group flex-1 min-w-[120px] sm:min-w-0 flex-shrink-0 flex items-center justify-center p-1 sm:p-2 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer">
          <div className="w-full h-16 sm:h-20 md:h-24 flex items-center justify-center text-slate-600 group-hover:text-slate-900 transition-colors">
            <svg className="w-full h-full" viewBox="0 0 170 90" fill="none">
              <polygon points="35,12 37.5,19 45,19 39,23.5 41,31 35,26.5 29,31 31,23.5 25,19 32.5,19" fill="currentColor"/>
              <path d="M26 72 C18 55 24 38 34 32 C31 44 36 58 43 68 C35 70 29 71 26 72Z" fill="currentColor"/>
              <path d="M44 72 C52 55 46 38 36 32 C39 44 34 58 27 68 C35 70 41 71 44 72Z" fill="currentColor"/>
              
              <text x="58" y="30" fill="currentColor" fontSize="9" fontWeight="bold" letterSpacing="0.3">
                WINNER OF 17TH
              </text>
              <line x1="58" y1="36" x2="162" y2="36" stroke="currentColor" strokeWidth="1" opacity="0.4"/>
              <text x="58" y="48" fill="currentColor" fontSize="12" fontWeight="900" letterSpacing="0.8">
                CONSUMERS
              </text>
              <text x="58" y="62" fill="currentColor" fontSize="13" fontWeight="900" letterSpacing="1">
                CHOICE
              </text>
              <line x1="58" y1="67" x2="162" y2="67" stroke="currentColor" strokeWidth="1" opacity="0.4"/>
              <text x="58" y="78" fill="currentColor" fontSize="8" fontWeight="bold" letterSpacing="0.5">
                AWARDS | 2023
              </text>
            </svg>
          </div>
        </div>

        {/* Logo 2: Brand of the Year Award */}
        <div className="group flex-1 min-w-[105px] sm:min-w-0 flex-shrink-0 flex items-center justify-center p-1 sm:p-2 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer">
          <div className="w-full h-16 sm:h-20 md:h-24 flex items-center justify-center text-slate-600 group-hover:text-slate-900 transition-colors">
            <svg className="w-full h-full" viewBox="0 0 140 90" fill="none">
              <circle cx="70" cy="40" r="32" stroke="currentColor" strokeWidth="2.5" fill="none"/>
              <circle cx="70" cy="40" r="27" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" fill="none"/>
              <path d="M50 48 C46 38 52 26 62 22 C60 30 63 42 70 48 Z" fill="currentColor" opacity="0.8"/>
              <path d="M90 48 C94 38 88 26 78 22 C80 30 77 42 70 48 Z" fill="currentColor" opacity="0.8"/>
              <polygon points="70,22 72,26 76,26 73,28.5 74.5,32.5 70,30 65.5,32.5 67,28.5 64,26 68,26" fill="currentColor"/>
              <path d="M42 66 L34 82 L50 76 L56 66 Z" fill="currentColor" opacity="0.85"/>
              <path d="M98 66 L106 82 L90 76 L84 66 Z" fill="currentColor" opacity="0.85"/>
              <text x="70" y="42" textAnchor="middle" fill="currentColor" fontSize="7.5" fontWeight="900" letterSpacing="0.5">
                BRAND
              </text>
              <text x="70" y="50" textAnchor="middle" fill="currentColor" fontSize="6" fontWeight="bold">
                OF THE YEAR
              </text>
              <text x="70" y="57" textAnchor="middle" fill="currentColor" fontSize="5.5" fontWeight="semibold">
                AWARDS
              </text>
            </svg>
          </div>
        </div>

        {/* Logo 3: IATA */}
        <div className="group flex-1 min-w-[105px] sm:min-w-0 flex-shrink-0 flex items-center justify-center p-1 sm:p-2 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer">
          <div className="w-full h-16 sm:h-20 md:h-24 flex items-center justify-center text-slate-600 group-hover:text-slate-900 transition-colors">
            <svg className="w-full h-full" viewBox="0 0 150 90" fill="none">
              <path d="M20 50 C40 22 110 22 130 50" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
              <path d="M30 56 C48 35 102 35 120 56" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
              <path d="M42 62 C56 46 94 46 108 62" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <text x="75" y="48" textAnchor="middle" fill="currentColor" fontSize="32" fontWeight="900" fontFamily="sans-serif" letterSpacing="4">
                IATA
              </text>
            </svg>
          </div>
        </div>

        {/* Logo 4: TAAP */}
        <div className="group flex-1 min-w-[105px] sm:min-w-0 flex-shrink-0 flex items-center justify-center p-1 sm:p-2 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer">
          <div className="w-full h-16 sm:h-20 md:h-24 flex items-center justify-center text-slate-600 group-hover:text-slate-900 transition-colors">
            <svg className="w-full h-full" viewBox="0 0 150 90" fill="none">
              <circle cx="75" cy="40" r="34" stroke="currentColor" strokeWidth="2" fill="none"/>
              <circle cx="75" cy="40" r="28" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" fill="none"/>
              <path d="M47 40 H103" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M51 32 Q75 42 99 32" stroke="currentColor" strokeWidth="1.2" fill="none"/>
              <path d="M51 48 Q75 38 99 48" stroke="currentColor" strokeWidth="1.2" fill="none"/>
              <text x="75" y="18" textAnchor="middle" fill="currentColor" fontSize="5.5" fontWeight="bold" letterSpacing="0.5">
                TRAVEL AGENTS
              </text>
              <text x="75" y="45" textAnchor="middle" fill="currentColor" fontSize="15" fontWeight="900" letterSpacing="1">
                TAAP
              </text>
              <text x="75" y="68" textAnchor="middle" fill="currentColor" fontSize="4.8" fontWeight="bold" letterSpacing="0.3">
                FEDERATION OF PAKISTAN
              </text>
            </svg>
          </div>
        </div>

        {/* Logo 5: Government Emblem of Pakistan */}
        <div className="group flex-1 min-w-[105px] sm:min-w-0 flex-shrink-0 flex items-center justify-center p-1 sm:p-2 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer">
          <div className="w-full h-16 sm:h-20 md:h-24 flex items-center justify-center text-slate-600 group-hover:text-slate-900 transition-colors">
            <svg className="w-full h-full" viewBox="0 0 140 90" fill="none">
              <path d="M72 10 A6 6 0 1 1 64 16 A5 5 0 1 0 72 10 Z" fill="currentColor"/>
              <polygon points="72,8 73.5,11 76.5,11 74,13 75,16 72,14 69,16 70,13 67.5,11 70.5,11" fill="currentColor"/>
              <path d="M56 24 C56 24 70 20 84 24 V46 C84 58 70 64 70 64 C70 64 56 58 56 46 Z" stroke="currentColor" strokeWidth="2.2" fill="none"/>
              <line x1="70" y1="22" x2="70" y2="62" stroke="currentColor" strokeWidth="1"/>
              <line x1="57" y1="42" x2="83" y2="42" stroke="currentColor" strokeWidth="1"/>
              <path d="M48 32 C44 44 52 60 62 66" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
              <path d="M92 32 C96 44 88 60 78 66" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
              <path d="M52 70 Q70 75 88 70 L86 76 Q70 81 54 76 Z" fill="currentColor"/>
              <text x="70" y="75" textAnchor="middle" fill="white" fontSize="4" fontWeight="bold">
                ایمان اتحاد تنظیم
              </text>
            </svg>
          </div>
        </div>

        {/* Logo 6: Saudi Vision 2030 */}
        <div className="group flex-1 min-w-[105px] sm:min-w-0 flex-shrink-0 flex items-center justify-center p-1 sm:p-2 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer">
          <div className="w-full h-16 sm:h-20 md:h-24 flex items-center justify-center text-slate-600 group-hover:text-slate-900 transition-colors">
            <svg className="w-full h-full" viewBox="0 0 150 90" fill="none">
              <text x="75" y="22" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="bold" fontFamily="serif">
                رؤيــــــــة VISION
              </text>
              <text x="75" y="56" textAnchor="middle" fill="currentColor" fontSize="28" fontWeight="900" letterSpacing="1">
                2030
              </text>
              <text x="75" y="70" textAnchor="middle" fill="currentColor" fontSize="5.5" fontWeight="semibold" letterSpacing="0.8">
                KINGDOM OF SAUDI ARABIA
              </text>
            </svg>
          </div>
        </div>

        {/* Logo 7: Nusuk */}
        <div className="group flex-1 min-w-[105px] sm:min-w-0 flex-shrink-0 flex items-center justify-center p-1 sm:p-2 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer">
          <div className="w-full h-16 sm:h-20 md:h-24 flex items-center justify-center text-slate-600 group-hover:text-slate-900 transition-colors">
            <svg className="w-full h-full" viewBox="0 0 140 90" fill="none">
              <rect x="54" y="14" width="32" height="32" rx="5" stroke="currentColor" strokeWidth="2.2" fill="none"/>
              <path d="M60 20 H80 V36 H60 Z" fill="currentColor" opacity="0.15"/>
              <path d="M65 25 H75 V32 H65 Z" stroke="currentColor" strokeWidth="1.8" fill="none"/>
              <text x="70" y="62" textAnchor="middle" fill="currentColor" fontSize="18" fontWeight="800" letterSpacing="1">
                nusuk
              </text>
              <text x="70" y="75" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="extrabold">
                نسك
              </text>
            </svg>
          </div>
        </div>

      </div>
    </section>
  );
}
