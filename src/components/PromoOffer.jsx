import React from "react";

export default function PromoOffer() {
  return (
    <section className="relative w-full max-w-[1120px] mx-auto px-4 sm:px-6 mt-8 mb-20">

      {/* =====================================================================
          PISA TOWER — Large, centered, floating above the banner
      ===================================================================== */}
      <div
        className="absolute left-1/2 -translate-x-1/2 pointer-events-none select-none z-20"
        style={{ bottom: "calc(100% - 60px)", width: "200px" }}
      >
        <img
          src="/pisa-tower.jpg"
          alt="Leaning Tower of Pisa"
          className="w-full h-auto object-contain"
          style={{ filter: "drop-shadow(0 4px 16px rgba(0,0,0,0.10))" }}
        />
      </div>

      {/* =====================================================================
          MAIN ORANGE BANNER
      ===================================================================== */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          background: "#f97316",
          borderRadius: "22px 22px 22px 0px",
          minHeight: "200px",
          boxShadow: "0 6px 32px rgba(249,115,22,0.30)",
        }}
      >

        {/* ── Grid / architectural pattern overlay ── */}
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(rgba(180,60,0,0.13) 1px, transparent 1px),
              linear-gradient(90deg, rgba(180,60,0,0.13) 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
          }}
        />

        {/* ── Blue rectangle behind "Offer" ── */}
        <div
          className="absolute z-10 pointer-events-none"
          style={{
            top: 0,
            left: "285px",
            width: "105px",
            height: "100%",
            background: "#29b6e8",
          }}
        />

        {/* ── Vertical bar lines inside blue (decorative) ── */}
        <div className="absolute z-10 pointer-events-none flex gap-[6px]"
          style={{ top: "50%", left: "308px", transform: "translateY(-50%)" }}>
          {[0,1,2].map(i => (
            <div key={i} style={{
              width: "3px", height: "48px",
              background: "rgba(255,255,255,0.35)",
              borderRadius: "2px",
            }} />
          ))}
        </div>

        {/* =====================================================================
            CONTENT ROW
        ===================================================================== */}
        <div className="relative z-20 flex flex-row items-stretch justify-between w-full">

          {/* LEFT: text block */}
          <div className="flex items-stretch gap-4 pl-8 sm:pl-12 py-8 flex-1">

            {/* Thin white vertical bar */}
            <div
              className="flex-shrink-0 self-stretch"
              style={{
                width: "2px",
                background: "rgba(255,255,255,0.55)",
                borderRadius: "2px",
                minHeight: "130px",
              }}
            />

            <div className="flex flex-col justify-center gap-0">

              {/* Heading */}
              <div className="flex items-center">
                <h2
                  className="font-bold leading-tight"
                  style={{ fontSize: "clamp(24px,3vw,36px)", color: "#1a1a1a" }}
                >
                  Last Minute&nbsp;
                </h2>
                <h2
                  className="font-bold leading-tight"
                  style={{
                    fontSize: "clamp(24px,3vw,36px)",
                    color: "#ffffff",
                    position: "relative",
                    zIndex: 15,
                  }}
                >
                  Offer
                </h2>
              </div>

              {/* Subtitle */}
              <p
                className="mt-2 font-semibold leading-snug"
                style={{ fontSize: "13px", color: "rgba(255,255,255,0.92)" }}
              >
                Cheap flights and aeroplan
                <br />
                tickets now
              </p>

              {/* Description bordered box */}
              <div
                className="relative mt-4"
                style={{
                  border: "1px solid rgba(255,255,255,0.45)",
                  borderRadius: "8px",
                  padding: "10px 14px",
                  maxWidth: "340px",
                  background: "rgba(255,255,255,0.06)",
                }}
              >
                {/* Bottom-left notch */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "-1px",
                    left: "0",
                    width: "28px",
                    height: "28px",
                    background: "#f97316",
                    borderTopRightRadius: "8px",
                    borderTop: "1px solid rgba(255,255,255,0.45)",
                    borderRight: "1px solid rgba(255,255,255,0.45)",
                  }}
                />
                <p
                  style={{
                    fontSize: "11px",
                    color: "rgba(255,255,255,0.80)",
                    lineHeight: "1.65",
                  }}
                >
                  Lorem ipsum dolor sit amet. Lorem Ipsn gravida. Pro ain gravida nibh vel velit an auctor
                  aliqueenean ollicitudin ain gravida nibh vel version an ipsum. Lorem ipsim dolor sit amet auctor
                  aliqueenean.
                </p>
              </div>

            </div>
          </div>

          {/* RIGHT: Traveler image — sits at bottom right, overflows */}
          <div
            className="relative flex-shrink-0 self-end pointer-events-none select-none"
            style={{
              width: "clamp(200px, 26vw, 310px)",
              marginBottom: "-2px",
              paddingRight: "16px",
            }}
          >
            <img
              src="/traveler-suitcase.jpg"
              alt="Traveler sitting on suitcase"
              className="w-full h-auto object-contain"
              style={{
                display: "block",
                filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.18))",
              }}
            />
          </div>

        </div>
      </div>

      {/* =====================================================================
          SPECIAL OFFER HEADING  (below banner)
      ===================================================================== */}
      <div className="relative mt-10 flex justify-center items-center">
        {/* Peach accent square behind "Special" */}
        <div
          className="absolute"
          style={{
            width: "32px",
            height: "38px",
            background: "#ffe4d6",
            borderRadius: "5px",
            left: "50%",
            transform: "translateX(-78px)",
            top: "-6px",
          }}
        />
        <h3
          className="relative z-10 font-bold tracking-tight"
          style={{ fontSize: "clamp(18px,2.2vw,24px)", color: "#1a1a1a" }}
        >
          Special{" "}
          <span style={{ color: "#f97316" }}>Offer</span>
        </h3>
      </div>

    </section>
  );
}


export default function PromoOffer() {
  return (
    <section className="relative w-full max-w-[1120px] mx-auto mt-24 sm:mt-32 lg:mt-36 mb-12 sm:mb-16 px-3 sm:px-6 overflow-visible">

      {/* =========================================================================
          TOP CENTER ILLUSTRATION: Leaning Tower of Pisa
          Floating above the orange banner — hides on very small screens
      ========================================================================= */}
      <div className="absolute -top-[140px] left-1/2 -translate-x-1/2 z-30 pointer-events-none hidden sm:block">
        <img
          src="/pisa-tower.jpg"
          alt="Leaning Tower of Pisa"
          className="h-48 object-contain"
          style={{ filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.18))" }}
        />
      </div>

      {/* =========================================================================
          MAIN ORANGE PROMO BANNER
      ========================================================================= */}
      <div
        className="relative w-full overflow-hidden flex flex-col md:flex-row items-center md:items-stretch justify-between"
        style={{
          background: "linear-gradient(105deg, #f97316 60%, #fb923c 100%)",
          borderRadius: "20px",
          boxShadow: "0 8px 40px 0 rgba(249,115,22,0.28), 0 2px 8px rgba(0,0,0,0.10)",
        }}
      >

        {/* ── Subtle radial overlay for texture ── */}
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            background: `
              radial-gradient(ellipse at 80% 110%, rgba(255,255,255,0.12) 0%, transparent 60%),
              radial-gradient(ellipse at 20% -20%, rgba(255,255,255,0.08) 0%, transparent 50%)
            `,
          }}
        />

        {/* ── Blue slanted stripe behind "Offer" word ──
             Positions itself responsively using percentage left  */}
        <div
          className="absolute z-0 pointer-events-none hidden sm:block"
          style={{
            top: 0,
            left: "clamp(200px, 28%, 340px)",
            width: "clamp(90px, 10%, 130px)",
            height: "clamp(80px, 55%, 120px)",
            background: "linear-gradient(160deg, #0ea5e9 70%, #38bdf8 100%)",
            clipPath: "polygon(0 0, 100% 0, 100% 78%, 0 100%)",
            WebkitClipPath: "polygon(0 0, 100% 0, 100% 78%, 0 100%)",
          }}
        />

        {/* =========================================================================
            LEFT / TOP CONTENT AREA
        ========================================================================= */}
        <div className="relative z-10 flex items-stretch gap-4 sm:gap-5 px-5 sm:px-8 lg:px-14 pt-7 pb-6 sm:py-9 flex-1 w-full">

          {/* Thin white vertical divider line — hidden on mobile */}
          <div
            className="hidden sm:block self-stretch flex-shrink-0"
            style={{
              width: "2px",
              background: "rgba(255,255,255,0.55)",
              borderRadius: "2px",
            }}
          />

          <div className="flex flex-col items-start text-left w-full">

            {/* ── Heading: Last Minute Offer ── */}
            <div className="flex items-center flex-wrap gap-x-2 gap-y-0 relative">
              <h2
                className="font-black tracking-tight leading-none"
                style={{
                  fontSize: "clamp(22px, 4vw, 38px)",
                  color: "#1c1917",
                  letterSpacing: "-0.5px",
                }}
              >
                Last Minute
              </h2>
              {/* "Offer" over the blue stripe */}
              <h2
                className="font-black tracking-tight leading-none"
                style={{
                  fontSize: "clamp(22px, 4vw, 38px)",
                  color: "#ffffff",
                  letterSpacing: "-0.5px",
                  position: "relative",
                  zIndex: 2,
                }}
              >
                Offer
              </h2>
            </div>

            {/* ── Subtitle ── */}
            <p
              className="font-semibold mt-2 leading-snug"
              style={{
                fontSize: "clamp(11px, 1.5vw, 14px)",
                color: "rgba(255,255,255,0.95)",
              }}
            >
              Cheap flights and aeroplan{" "}
              <span className="hidden xs:inline"><br /></span>
              tickets now
            </p>

            {/* ── Description border box ── */}
            <div
              className="relative mt-3 sm:mt-4 w-full"
              style={{
                border: "1.5px solid rgba(255,255,255,0.50)",
                borderRadius: "10px",
                padding: "10px 14px",
                maxWidth: "min(360px, 100%)",
                background: "rgba(255,255,255,0.07)",
                backdropFilter: "blur(4px)",
              }}
            >
              {/* Notch triangle at bottom-left */}
              <div
                className="absolute"
                style={{
                  bottom: "-8px",
                  left: "18px",
                  width: "14px",
                  height: "8px",
                  background: "#f97316",
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                }}
              />
              <p
                style={{
                  fontSize: "clamp(9px, 1.2vw, 12px)",
                  color: "rgba(255,255,255,0.82)",
                  lineHeight: "1.65",
                }}
              >
                Lorem ipsum dolor sit amet. Lorem Ipsn gravida. Pro ain gravida nibh vel
                velit an auctor aliquenean sollicitudin ain gravida nibh vel version an
                ipsum. Lorem ipsum dolor sit amet auctor aliquenean.
              </p>
            </div>

          </div>
        </div>

        {/* =========================================================================
            RIGHT SIDE: Traveler Mascot sitting on suitcase
            — Stacks below on mobile, floats right on md+
        ========================================================================= */}
        <div className="mt-4 md:mt-0 relative z-10 flex-shrink-0 flex items-end justify-center">
          <img
            src="/traveler-suitcase.jpg"
            alt="Traveler sitting on a suitcase"
            className="w-full h-auto object-contain"
            style={{
              maxHeight: "clamp(160px, 22vw, 240px)",
              filter: "drop-shadow(0 6px 18px rgba(0,0,0,0.20))",
            }}
          />
        </div>

      </div>
    </section>
  );
}

