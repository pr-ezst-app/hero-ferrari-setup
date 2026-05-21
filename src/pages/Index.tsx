import { useEffect, useRef, useState } from "react";

const CAR_IMAGE = "https://cdn.ezst.app/projects/df60d92c-ea2d-439c-aaff-2178f520ac47/files/c5639c51-235f-4578-a90d-3dcfaacbea4d.jpg";

export default function Index() {
  const [loaded, setLoaded] = useState(false);
  const [mouseX, setMouseX] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    setMouseX(x);
  };

  return (
    <div
      className="min-h-screen bg-[#F5F3EF] overflow-hidden"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      {/* Top nav */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-10 py-7"
        style={{
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateY(0)" : "translateY(-12px)",
          transition: "opacity 1s ease 0.2s, transform 1s ease 0.2s",
        }}
      >
        <span
          className="tracking-[0.3em] text-[10px] uppercase text-[#1a1a1a]"
          style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 400 }}
        >
          Est. 2024
        </span>
        <span
          className="tracking-[0.5em] text-[11px] uppercase text-[#1a1a1a]"
          style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}
        >
          Veloce
        </span>
        <button
          className="tracking-[0.3em] text-[10px] uppercase text-[#1a1a1a] hover:opacity-50 transition-opacity duration-300"
          style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 400 }}
        >
          Discover
        </button>
      </nav>

      {/* Hero */}
      <div className="relative min-h-screen flex flex-col items-center justify-center">

        {/* Giant background word */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
          style={{
            opacity: loaded ? 1 : 0,
            transition: "opacity 1.4s ease 0.6s",
          }}
        >
          <span
            className="text-[#EAE7E0] leading-none text-center"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 300,
              fontSize: "clamp(140px, 22vw, 380px)",
              letterSpacing: "-0.02em",
              userSelect: "none",
            }}
          >
            POWER
          </span>
        </div>

        {/* Car image */}
        <div
          className="relative z-10 w-full max-w-4xl px-8"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded
              ? `translateX(${mouseX * -18}px) translateY(0)`
              : "translateY(30px)",
            transition: loaded
              ? "opacity 1.2s ease 0.4s, transform 0.08s linear"
              : "opacity 1.2s ease 0.4s, transform 1.2s ease 0.4s",
          }}
        >
          <img
            src={CAR_IMAGE}
            alt="Luxury vehicle"
            className="w-full object-contain"
            style={{ mixBlendMode: "multiply", filter: "contrast(1.05)" }}
          />
        </div>

        {/* Bottom headline */}
        <div
          className="absolute bottom-0 left-0 right-0 flex flex-col items-center pb-16"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 1s ease 0.9s, transform 1s ease 0.9s",
          }}
        >
          <p
            className="text-[#8a8680] text-center max-w-xs leading-relaxed"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontWeight: 300,
              fontSize: "clamp(15px, 1.6vw, 20px)",
              letterSpacing: "0.04em",
            }}
          >
            Where engineering meets desire.
          </p>

          <div className="mt-8 flex items-center gap-8">
            <div className="h-px w-16 bg-[#C5BFB5]" />
            <button
              className="tracking-[0.35em] text-[10px] uppercase text-[#1a1a1a] hover:text-[#8a8680] transition-colors duration-300"
              style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}
            >
              Reserve Now
            </button>
            <div className="h-px w-16 bg-[#C5BFB5]" />
          </div>
        </div>

        {/* Left vertical text */}
        <div
          className="absolute left-8 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center gap-6"
          style={{
            opacity: loaded ? 1 : 0,
            transition: "opacity 1s ease 1.1s",
          }}
        >
          <div className="h-16 w-px bg-[#C5BFB5]" />
          <span
            className="text-[#B0AAA0] tracking-[0.3em] text-[9px] uppercase"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              writingMode: "vertical-rl",
              fontWeight: 300,
            }}
          >
            2026 Collection
          </span>
        </div>

        {/* Right vertical text */}
        <div
          className="absolute right-8 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center gap-6"
          style={{
            opacity: loaded ? 1 : 0,
            transition: "opacity 1s ease 1.1s",
          }}
        >
          <span
            className="text-[#B0AAA0] tracking-[0.3em] text-[9px] uppercase"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              writingMode: "vertical-rl",
              fontWeight: 300,
            }}
          >
            Handcrafted Excellence
          </span>
          <div className="h-16 w-px bg-[#C5BFB5]" />
        </div>
      </div>
    </div>
  );
}
