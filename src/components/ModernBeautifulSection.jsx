import React, { useState, useEffect, useRef } from "react";

// --- Destination Data ---
const destinations = [
  {
    id: 1,
    country: "Australia",
    price: "PKR 75,000",
    flagCode: "au",
    image: "/src/assets/dest_australia.jpg",
    alt: "Sydney Opera House, Australia",
  },
  {
    id: 2,
    country: "Thailand",
    price: "PKR 18,000",
    flagCode: "th",
    image: "/src/assets/dest_thailand.jpg",
    alt: "Phi Phi Islands, Thailand",
  },
  {
    id: 3,
    country: "Malaysia Evisa",
    price: "PKR 14,500",
    flagCode: "my",
    image: "/src/assets/dest_malaysia.jpg",
    alt: "Petronas Twin Towers, Malaysia",
  },
  {
    id: 4,
    country: "Singapore",
    price: "PKR 12,500",
    flagCode: "sg",
    image: "/src/assets/dest_singapore.jpg",
    alt: "Marina Bay Sands, Singapore",
  },
  {
    id: 5,
    country: "Azerbaijan",
    price: "PKR 12,000",
    flagCode: "az",
    image: "/src/assets/dest_azerbaijan.jpg",
    alt: "Baku Flame Towers, Azerbaijan",
  },
  {
    id: 6,
    country: "Turkey",
    price: "PKR 68,000",
    flagCode: "tr",
    image: "/src/assets/dest_turkey.jpg",
    alt: "Cappadocia, Turkey",
  },
  {
    id: 7,
    country: "UK",
    price: "PKR 65,000",
    flagCode: "gb",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80",
    alt: "Big Ben, London UK",
  },
  {
    id: 8,
    country: "Indonesia",
    price: "PKR 25,000",
    flagCode: "id",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
    alt: "Bali, Indonesia",
  },
  {
    id: 9,
    country: "USA",
    price: "PKR 72,000",
    flagCode: "us",
    image: "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?w=800&q=80",
    alt: "New York City, USA",
  },
  {
    id: 10,
    country: "Italy",
    price: "PKR 32,000",
    flagCode: "it",
    image: "https://images.unsplash.com/photo-1534445867742-43195f401b6c?w=800&q=80",
    alt: "Amalfi Coast, Italy",
  },
];

// --- Destination Card with Dynamic SVG Custom Shape ---
function DestinationCard({ country, price, flagCode, image, alt }) {
  const cardRef = useRef(null);
  const [dims, setDims] = useState({ w: 200, h: 240 });

  useEffect(() => {
    if (!cardRef.current) return;
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setDims({
          w: entry.contentRect.width,
          h: entry.contentRect.height,
        });
      }
    });
    resizeObserver.observe(cardRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  const { w, h } = dims;
  const r = 16; // corner radius of outer container
  const notchW = 34; // cutout width
  const notchH = 22; // cutout height

  // The path for the custom shape with smooth rounded corners at the bottom right notch
  const d = `
    M ${r},0
    H ${w - r}
    A ${r},${r} 0 0 1 ${w},${r}
    V ${h - notchH - r}
    A ${r},${r} 0 0 0 ${w - r},${h - notchH}
    H ${w - notchW + r}
    A ${r},${r} 0 0 0 ${w - notchW},${h - notchH + r}
    V ${h - r}
    A ${r},${r} 0 0 1 ${w - notchW - r},${h}
    H ${r}
    A ${r},${r} 0 0 1 0,${h - r}
    V ${r}
    A ${r},${r} 0 0 1 ${r},0
    Z
  `;

  return (
    <article className="mbs-card-container" ref={cardRef}>
      {/* Background SVG drawing the custom shape */}
      <svg
        className="mbs-card-bg-svg"
        viewBox={`0 0 ${w} ${h}`}
        width={w}
        height={h}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d={d}
          fill="#ffffff"
          stroke="#FFCCA8"
          strokeWidth="1.5"
        />
      </svg>

      {/* Card Content inside padding */}
      <div className="mbs-card-content">
        <div className="mbs-card-img-wrap">
          <img src={image} alt={alt} loading="lazy" className="mbs-card-img" />
        </div>
        <div className="mbs-card-info">
          <div className="mbs-card-title-row">
            <span className="mbs-card-country">{country}</span>
            <img
              src={`https://flagcdn.com/w40/${flagCode}.png`}
              alt={`${country} flag`}
              className="mbs-card-flag"
              loading="lazy"
            />
          </div>
          <p className="mbs-card-price">{price}</p>
        </div>
      </div>
    </article>
  );
}

// --- Topography Map Background Wavy Lines ---
function TopoBackground() {
  return (
    <svg
      className="mbs-topo-bg"
      viewBox="0 0 1440 800"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M -100,120 C 150,50 350,220 750,100 C 1050,0 1250,150 1600,50" stroke="#EED7C5" strokeWidth="1.5" opacity="0.3" />
      <path d="M -100,220 C 200,120 400,320 800,170 C 1100,70 1300,220 1600,120" stroke="#EED7C5" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.25" />
      <path d="M -100,320 C 250,220 450,420 850,270 C 1150,170 1350,320 1600,220" stroke="#EED7C5" strokeWidth="1.5" opacity="0.35" />
      <path d="M -100,420 C 300,320 500,520 900,370 C 1200,270 1400,420 1600,320" stroke="#EED7C5" strokeWidth="1" opacity="0.2" />
      <path d="M -100,520 C 350,420 550,620 950,470 C 1250,370 1450,520 1600,420" stroke="#EED7C5" strokeWidth="1.8" strokeDasharray="6 3" opacity="0.28" />
      <path d="M -100,620 C 400,520 600,720 1000,570 C 1300,470 1500,620 1600,520" stroke="#EED7C5" strokeWidth="1.5" opacity="0.3" />
    </svg>
  );
}

// --- Main Section Component ---
export default function ModernBeautifulSection() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

        @keyframes mbsFloat1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -40px) scale(1.08); }
          66% { transform: translate(-20px, 20px) scale(0.95); }
        }

        #modern-beautiful-section {
          width: 100%;
          max-width: 1120px;
          margin: 0 auto;
          padding: 70px 24px 80px;
          position: relative;
          background: #FFFDFB;
          font-family: 'Inter', sans-serif;
          overflow: hidden;
          border-radius: 24px;
        }

        .mbs-topo-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
          pointer-events: none;
        }

        .mbs-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          margin-bottom: 45px;
          position: relative;
          z-index: 1;
        }

        .mbs-pin {
          width: 56px;
          height: 70px;
          margin-bottom: 14px;
          filter: drop-shadow(0 8px 16px rgba(255,122,26,0.35));
        }

        /* Heading Wrapper with Step Blob Background */
        .mbs-heading-wrapper {
          position: relative;
          display: inline-block;
          padding: 8px 24px;
          margin-bottom: 4px;
        }

        .mbs-header-blob-svg {
          position: absolute;
          top: -14px;
          left: -12px;
          width: 115px;
          height: 105px;
          z-index: -1;
          pointer-events: none;
          opacity: 0.9;
        }

        .mbs-heading {
          font-size: clamp(26px, 4vw, 38px);
          font-weight: 800;
          line-height: 1.15;
          margin: 0;
          letter-spacing: -0.5px;
          position: relative;
        }
        .mbs-heading-dark  { color: #1a1a2e; }
        .mbs-heading-orange { color: #FF7A1A; }

        .mbs-subtitle {
          font-size: 14px;
          color: #aaaaaa;
          font-weight: 500;
          margin: 6px 0 0;
          letter-spacing: 0.3px;
        }

        .mbs-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 18px;
          position: relative;
          z-index: 1;
        }

        /* Card Container Styles */
        .mbs-card-container {
          position: relative;
          background: transparent;
          cursor: pointer;
          transition: transform 0.28s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .mbs-card-container:hover {
          transform: translateY(-6px);
        }

        .mbs-card-bg-svg {
          position: absolute;
          top: 0;
          left: 0;
          z-index: 0;
          pointer-events: none;
          filter: drop-shadow(0 4px 10px rgba(255, 122, 26, 0.05));
          transition: filter 0.28s ease;
        }
        .mbs-card-bg-svg path {
          transition: stroke 0.28s ease, fill 0.28s ease;
        }
        .mbs-card-container:hover .mbs-card-bg-svg {
          filter: drop-shadow(0 12px 24px rgba(255, 122, 26, 0.20));
        }
        .mbs-card-container:hover .mbs-card-bg-svg path {
          stroke: #FF7A1A;
        }

        .mbs-card-content {
          position: relative;
          z-index: 1;
          padding: 8px;
        }

        .mbs-card-img-wrap {
          width: 100%;
          height: 125px;
          overflow: hidden;
          border-radius: 12px 12px 12px 12px;
        }
        .mbs-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }
        .mbs-card-container:hover .mbs-card-img {
          transform: scale(1.05);
        }

        .mbs-card-info {
          padding: 10px 6px 4px 6px;
        }
        .mbs-card-title-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 5px;
        }
        .mbs-card-country {
          font-size: 14px;
          font-weight: 700;
          color: #1a1a2e;
          line-height: 1.2;
        }

        /* Pin icon glow on dark bg */
        .mbs-pin {
          filter: drop-shadow(0 8px 24px rgba(255,122,26,0.6)) drop-shadow(0 0 40px rgba(255,100,30,0.4));
        }
        .mbs-card-flag {
          width: 20px;
          height: auto;
          max-height: 13px;
          object-fit: contain;
          border-radius: 2px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.12);
          flex-shrink: 0;
        }
        .mbs-card-price {
          font-size: 13px;
          font-weight: 800;
          color: #FF7A1A;
          margin: 0;
        }

        @media (max-width: 1024px) { .mbs-grid { grid-template-columns: repeat(4, 1fr); } }
        @media (max-width: 768px)  { .mbs-grid { grid-template-columns: repeat(3, 1fr); } }
        @media (max-width: 520px)  {
          .mbs-grid { grid-template-columns: repeat(2, 1fr); }
          .mbs-card-img-wrap { height: 110px; }
        }
      `}</style>

      <section id="modern-beautiful-section" aria-labelledby="modern-beautiful-heading">
        
        {/* Topography Map Background */}
        <TopoBackground />

        {/* Header */}
        <div className="mbs-header">
          <svg className="mbs-pin" viewBox="0 0 48 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <linearGradient id="pinGradMbs2" x1="0%" y1="0%" x2="60%" y2="100%">
                <stop offset="0%" stopColor="#FFA040" />
                <stop offset="100%" stopColor="#FF6200" />
              </linearGradient>
            </defs>
            <path d="M24 0C10.75 0 0 10.75 0 24C0 42 24 64 24 64C24 64 48 42 48 24C48 10.75 37.25 0 24 0Z" fill="url(#pinGradMbs2)" />
            <circle cx="24" cy="23" r="9.5" fill="white" opacity="0.92" />
          </svg>

          {/* Heading with Step Blob Shape */}
          <div className="mbs-heading-wrapper">
            <svg className="mbs-header-blob-svg" viewBox="0 0 115 105" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              {/* Custom step shape path matching the green circle highlight */}
              <path
                d="M 25,0 
                   H 70 
                   A 20,20 0 0 1 90,20 
                   V 35 
                   A 15,15 0 0 0 105,50 
                   H 115 
                   A 0,0 0 0 1 115,50 
                   V 85 
                   A 20,20 0 0 1 95,105 
                   H 25 
                   A 25,25 0 0 1 0,80 
                   V 25 
                   A 25,25 0 0 1 25,0 
                   Z"
                fill="#FDF3EB"
              />
            </svg>
            <h2 id="modern-beautiful-heading" className="mbs-heading">
              <span className="mbs-heading-dark">Modern &amp;&nbsp;</span>
              <span className="mbs-heading-orange">Beautiful</span>
            </h2>
          </div>
          
          <p className="mbs-subtitle">Explore the World For Yourself</p>
        </div>

        {/* Cards Grid */}
        <div className="mbs-grid" role="list" aria-label="Destination cards">
          {destinations.map((dest) => (
            <div key={dest.id} role="listitem">
              <DestinationCard
                country={dest.country}
                price={dest.price}
                flagCode={dest.flagCode}
                image={dest.image}
                alt={dest.alt}
              />
            </div>
          ))}
        </div>

      </section>
    </>
  );
}
