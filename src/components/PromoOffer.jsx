import React from "react";

export default function PromoOffer() {
  return (
    <section className="relative w-full max-w-[1200px] mx-auto px-4 sm:px-6 mt-28 sm:mt-36 mb-20">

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

