import React from "react";

export default function UmrahPackages() {
  return (
    <section className="relative w-full max-w-[1120px] mx-auto mt-6 mb-16 px-4 sm:px-6 bg-white overflow-hidden">

      {/* =========================================================================
          BACKGROUND WATERMARK ACCENTS
      ========================================================================= */}
      {/* Soft Peach Rectangle watermark top-left */}
      <div className="absolute top-4 left-4 z-0 pointer-events-none select-none opacity-70">
        <svg className="w-20 h-20" viewBox="0 0 80 80" fill="none">
          <path
            d="M 18 6 H 68 A 8 8 0 0 1 76 14 V 68 A 8 8 0 0 1 68 76 H 12 A 8 8 0 0 1 4 68 V 26 A 8 8 0 0 1 12 18 H 18 Z"
            fill="#fff0eb"
          />
        </svg>
      </div>

      {/* =========================================================================
          SECTION HEADER
      ========================================================================= */}
      <div className="relative z-10 flex items-center gap-4 mb-8 pt-6">
        <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-[#1e293b]">
          UMRAH{" "}
          <span className="text-[#d1d5db] font-black">PACKAGES</span>
        </h2>
        {/* Inline 3D Isometric Kaaba/Mosque Illustration */}
        <div className="flex-shrink-0 ml-3">
          <svg
            width="80"
            height="72"
            viewBox="0 0 120 110"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* ── Sky ── */}
            <rect width="120" height="110" rx="8" fill="#e0f2fe"/>

            {/* ── Sun ── */}
            <circle cx="98" cy="14" r="8" fill="#fbbf24"/>
            <circle cx="98" cy="14" r="5" fill="#fde68a"/>

            {/* ── Clouds ── */}
            <ellipse cx="22" cy="12" rx="12" ry="5.5" fill="white" opacity="0.95"/>
            <ellipse cx="32" cy="10" rx="9" ry="5" fill="white" opacity="0.95"/>
            <ellipse cx="14" cy="14" rx="8" ry="4" fill="white" opacity="0.95"/>

            {/* ── Ground / Courtyard ── */}
            <ellipse cx="60" cy="88" rx="54" ry="16" fill="#e2e8f0"/>
            <ellipse cx="60" cy="87" rx="44" ry="12" fill="#f1f5f9"/>
            {/* courtyard marble lines */}
            <line x1="16" y1="87" x2="104" y2="87" stroke="#cbd5e1" strokeWidth="0.5"/>
            <line x1="20" y1="83" x2="100" y2="83" stroke="#cbd5e1" strokeWidth="0.4"/>
            <line x1="24" y1="91" x2="96" y2="91" stroke="#cbd5e1" strokeWidth="0.4"/>

            {/* ── Mosque Base Platform ── */}
            {/* Isometric top face */}
            <polygon points="60,52 88,62 60,72 32,62" fill="#e2e8f0"/>
            {/* Isometric right face */}
            <polygon points="88,62 88,78 60,88 60,72" fill="#cbd5e1"/>
            {/* Isometric left face */}
            <polygon points="32,62 32,78 60,88 60,72" fill="#f1f5f9"/>

            {/* ── Mosque Building ── */}
            {/* Isometric top */}
            <polygon points="60,38 80,47 60,56 40,47" fill="#f8fafc"/>
            {/* Right face */}
            <polygon points="80,47 80,62 60,72 60,56" fill="#e2e8f0"/>
            {/* Left face */}
            <polygon points="40,47 40,62 60,72 60,56" fill="#f1f5f9"/>

            {/* ── Center Dome ── */}
            <ellipse cx="60" cy="37" rx="10" ry="5" fill="#10b981"/>
            <path d="M50,37 Q60,22 70,37" fill="#10b981"/>
            <ellipse cx="60" cy="37" rx="10" ry="5" fill="#059669" opacity="0.5"/>
            {/* dome crescent */}
            <line x1="60" y1="22" x2="60" y2="18" stroke="#f59e0b" strokeWidth="1.2"/>
            <text x="60" y="18" textAnchor="middle" fontSize="6" fill="#f59e0b">☽</text>

            {/* ── Kaaba (black cube - center) ── */}
            {/* Top face - isometric */}
            <polygon points="60,54 68,58 60,62 52,58" fill="#334155"/>
            {/* Right face */}
            <polygon points="68,58 68,68 60,72 60,62" fill="#0f172a"/>
            {/* Left face */}
            <polygon points="52,58 52,68 60,72 60,62" fill="#1e293b"/>
            {/* Gold band on right face */}
            <polygon points="68,58 68,61 60,65 60,62" fill="#d97706" opacity="0.9"/>
            {/* Gold band on left face */}
            <polygon points="52,58 52,61 60,65 60,62" fill="#b45309" opacity="0.9"/>
            {/* Door (right face) */}
            <polygon points="65,62 67,63 67,68 65,67" fill="#92400e" opacity="0.9"/>

            {/* ── Left Front Minaret ── */}
            {/* shaft */}
            <rect x="33" y="44" width="4" height="24" fill="#94a3b8" rx="1"/>
            {/* balcony */}
            <rect x="31" y="54" width="8" height="2.5" rx="0.5" fill="#7c8fa6"/>
            {/* cap */}
            <rect x="32.5" y="41" width="5" height="4" rx="0.5" fill="#7c8fa6"/>
            {/* spire */}
            <polygon points="35,36 32.5,41 37.5,41" fill="#64748b"/>
            <line x1="35" y1="36" x2="35" y2="33" stroke="#f59e0b" strokeWidth="1"/>
            <text x="35" y="33" textAnchor="middle" fontSize="5" fill="#f59e0b">☽</text>

            {/* ── Right Front Minaret ── */}
            <rect x="83" y="44" width="4" height="24" fill="#94a3b8" rx="1"/>
            <rect x="81" y="54" width="8" height="2.5" rx="0.5" fill="#7c8fa6"/>
            <rect x="82.5" y="41" width="5" height="4" rx="0.5" fill="#7c8fa6"/>
            <polygon points="85,36 82.5,41 87.5,41" fill="#64748b"/>
            <line x1="85" y1="36" x2="85" y2="33" stroke="#f59e0b" strokeWidth="1"/>
            <text x="85" y="33" textAnchor="middle" fontSize="5" fill="#f59e0b">☽</text>

            {/* ── Small side domes ── */}
            <ellipse cx="46" cy="46" rx="5" ry="3" fill="#34d399" opacity="0.7"/>
            <path d="M41,46 Q46,38 51,46" fill="#34d399" opacity="0.7"/>
            <ellipse cx="74" cy="46" rx="5" ry="3" fill="#34d399" opacity="0.7"/>
            <path d="M69,46 Q74,38 79,46" fill="#34d399" opacity="0.7"/>

            {/* ── Palm Trees ── */}
            {/* Left palm */}
            <rect x="10" y="72" width="2.5" height="16" rx="1" fill="#92400e"/>
            <ellipse cx="11" cy="72" rx="8" ry="4" fill="#16a34a" opacity="0.9"/>
            <ellipse cx="7" cy="70" rx="5" ry="2.5" fill="#15803d" opacity="0.8"/>
            <ellipse cx="16" cy="70" rx="5" ry="2.5" fill="#15803d" opacity="0.8"/>
            <ellipse cx="11" cy="68" rx="4" ry="2" fill="#16a34a" opacity="0.85"/>
            {/* Right palm */}
            <rect x="107" y="72" width="2.5" height="16" rx="1" fill="#92400e"/>
            <ellipse cx="108" cy="72" rx="8" ry="4" fill="#16a34a" opacity="0.9"/>
            <ellipse cx="104" cy="70" rx="5" ry="2.5" fill="#15803d" opacity="0.8"/>
            <ellipse cx="113" cy="70" rx="5" ry="2.5" fill="#15803d" opacity="0.8"/>
            <ellipse cx="108" cy="68" rx="4" ry="2" fill="#16a34a" opacity="0.85"/>

            {/* ── Pilgrims (tiny white figures) ── */}
            <circle cx="54" cy="84" r="1.5" fill="white" opacity="0.8"/>
            <circle cx="60" cy="86" r="1.5" fill="white" opacity="0.8"/>
            <circle cx="67" cy="84" r="1.5" fill="white" opacity="0.8"/>
            <circle cx="48" cy="86" r="1.5" fill="white" opacity="0.7"/>
            <circle cx="73" cy="86" r="1.5" fill="white" opacity="0.7"/>
          </svg>
        </div>
      </div>

      {/* =========================================================================
          CARDS LAYOUT
      ========================================================================= */}
      <div className="relative z-10 flex flex-col gap-4">

        {/* ROW 1: Full-width card — Mecca Kaaba aerial */}
        <div className="group relative w-full h-[220px] rounded-xl overflow-hidden cursor-pointer shadow-md">
          <img
            src="/mecca-kaaba.jpg"
            alt="Saudia Arabia Standard Umrah July"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
          <div className="absolute bottom-4 left-5 z-10">
            <p className="text-white text-sm font-semibold leading-none mb-1.5 drop-shadow">
              Saudia Arabia Standard Umrah July
            </p>
            <p className="text-[#f97316] text-xl font-black tracking-tight drop-shadow">
              PKR 240,000
            </p>
          </div>
        </div>

        {/* ROW 2: 50/50 Split */}
        <div className="flex flex-col sm:flex-row gap-4">

          {/* LEFT: Tall card — Medina Green Dome */}
          <div className="group relative w-full sm:w-1/2 h-[320px] rounded-xl overflow-hidden cursor-pointer shadow-md">
            <img
              src="/madinah-nabawi.jpg"
              alt="Saudia Arabia Standard Umrah July"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-4 left-5 z-10">
              <p className="text-white text-sm font-semibold leading-none mb-1.5 drop-shadow">
                Saudia Arabia Standard Umrah July
              </p>
              <p className="text-[#f97316] text-xl font-black tracking-tight drop-shadow">
                PKR 22,500
              </p>
            </div>
          </div>

          {/* RIGHT: Stack of 3 smaller cards */}
          <div className="w-full sm:w-1/2 flex flex-col gap-4">

            {/* Small Card 1 — Kaaba close */}
            <div className="group relative w-full h-[96px] rounded-xl overflow-hidden cursor-pointer shadow-md">
              <img
                src="/mecca-kaaba.jpg"
                alt="Saudia Arabia Prime Umrah July"
                className="absolute inset-0 w-full h-full object-cover object-[50%_40%] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-3 left-4 z-10">
                <p className="text-white text-xs font-semibold leading-none mb-1 drop-shadow">
                  Saudia Arabia Prime Umrah July
                </p>
                <p className="text-[#f97316] text-base font-black tracking-tight drop-shadow">
                  PKR 24,000
                </p>
              </div>
            </div>

            {/* Small Card 2 — Makkah night clock tower */}
            <div className="group relative w-full h-[96px] rounded-xl overflow-hidden cursor-pointer shadow-md">
              <img
                src="/makkah-night.jpg"
                alt="Short Umrah July"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-3 left-4 z-10">
                <p className="text-white text-xs font-semibold leading-none mb-1 drop-shadow">
                  Short Umrah July
                </p>
                <p className="text-[#f97316] text-base font-black tracking-tight drop-shadow">
                  PKR 200,000
                </p>
              </div>
            </div>

            {/* Small Card 3 — Madinah */}
            <div className="group relative w-full h-[96px] rounded-xl overflow-hidden cursor-pointer shadow-md">
              <img
                src="/madinah-nabawi.jpg"
                alt="Saudia Arabia Executive Umrah July"
                className="absolute inset-0 w-full h-full object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-3 left-4 z-10">
                <p className="text-white text-xs font-semibold leading-none mb-1 drop-shadow">
                  Saudia Arabia Executive Umrah July
                </p>
                <p className="text-[#f97316] text-base font-black tracking-tight drop-shadow">
                  PKR 299,000
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
}
