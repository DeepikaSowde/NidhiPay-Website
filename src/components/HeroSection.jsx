import { useEffect, useRef, useState } from "react";
import { Play, Calendar } from "lucide-react";
import gsap from "gsap";
import heroImage from "../assets/herosection_img.png";

const SIDE_PLEAT_COUNT = 4;

const HeroSection = ({ onNavigate }) => {
  const showcaseRef = useRef(null);
  const imageRef = useRef(null);
  const leftPleatRefs = useRef([]);
  const rightPleatRefs = useRef([]);

  const [revealComplete, setRevealComplete] = useState(() => {
    if (typeof window !== "undefined") {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return false;
  });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const updateCurtains = (openProgress) => {
      const totalWidth = 500;
      const center = totalWidth / 2;
      const totalHeight = 400;

      // Move slightly past outer bounds (to -15 and 515) so zero edge remains
      const leftInner = center * (1 - openProgress) - 15 * openProgress;
      const rightInner = center + center * openProgress + 15 * openProgress;
      const bend = Math.sin(openProgress * Math.PI) * 46;

      // Left Curtain Panel (anchors on left edge at -15, inner edge moves 250 -> -15)
      const leftAnchor = -15;
      const leftWidth = Math.max(0, leftInner - leftAnchor);
      const leftPleatW = leftWidth / SIDE_PLEAT_COUNT;

      leftPleatRefs.current.forEach((pathEl, index) => {
        if (!pathEl) return;
        const x0 = leftAnchor + index * leftPleatW;
        const x1 = leftAnchor + (index + 1) * leftPleatW;

        const inf0 = index / SIDE_PLEAT_COUNT;
        const inf1 = (index + 1) / SIDE_PLEAT_COUNT;

        // Theatre drape curve: inner edge pulls smoothly inward/outward
        const ctrlX0 = x0 + bend * inf0;
        const ctrlX1 = x1 + bend * inf1;

        const wave0 =
          Math.sin(openProgress * Math.PI * 2 + index * 1.1) *
          (8 * openProgress + 2.5);
        const wave1 =
          Math.sin(openProgress * Math.PI * 2 + (index + 1) * 1.1) *
          (8 * openProgress + 2.5);

        const botY0 = totalHeight - 8 + wave0;
        const botY1 = totalHeight - 8 + wave1;
        const midX = (x0 + x1) / 2;
        const midY = (botY0 + botY1) / 2 + (index % 2 === 0 ? 6 : -4);

        const d = [
          `M ${x0.toFixed(1)},0`,
          `L ${x1.toFixed(1)},0`,
          `C ${ctrlX1.toFixed(1)},${(totalHeight * 0.34).toFixed(1)} ${ctrlX1.toFixed(1)},${(totalHeight * 0.72).toFixed(1)} ${x1.toFixed(1)},${botY1.toFixed(1)}`,
          `Q ${midX.toFixed(1)},${midY.toFixed(1)} ${x0.toFixed(1)},${botY0.toFixed(1)}`,
          `C ${ctrlX0.toFixed(1)},${(totalHeight * 0.72).toFixed(1)} ${ctrlX0.toFixed(1)},${(totalHeight * 0.34).toFixed(1)} ${x0.toFixed(1)},0`,
          "Z",
        ].join(" ");

        pathEl.setAttribute("d", d);
      });

      // Right Curtain Panel (inner edge moves 250 -> 515, anchors at 515)
      const rightAnchor = totalWidth + 15;
      const rightWidth = Math.max(0, rightAnchor - rightInner);
      const rightPleatW = rightWidth / SIDE_PLEAT_COUNT;

      rightPleatRefs.current.forEach((pathEl, index) => {
        if (!pathEl) return;
        const x0 = rightInner + index * rightPleatW;
        const x1 = rightInner + (index + 1) * rightPleatW;

        const inf0 = 1 - index / SIDE_PLEAT_COUNT;
        const inf1 = 1 - (index + 1) / SIDE_PLEAT_COUNT;

        const ctrlX0 = x0 - bend * inf0;
        const ctrlX1 = x1 - bend * inf1;

        const wave0 =
          Math.sin(openProgress * Math.PI * 2 + index * 1.1) *
          (8 * openProgress + 2.5);
        const wave1 =
          Math.sin(openProgress * Math.PI * 2 + (index + 1) * 1.1) *
          (8 * openProgress + 2.5);

        const botY0 = totalHeight - 8 + wave0;
        const botY1 = totalHeight - 8 + wave1;
        const midX = (x0 + x1) / 2;
        const midY = (botY0 + botY1) / 2 + (index % 2 === 0 ? -4 : 6);

        const d = [
          `M ${x0.toFixed(1)},0`,
          `L ${x1.toFixed(1)},0`,
          `C ${ctrlX1.toFixed(1)},${(totalHeight * 0.34).toFixed(1)} ${ctrlX1.toFixed(1)},${(totalHeight * 0.72).toFixed(1)} ${x1.toFixed(1)},${botY1.toFixed(1)}`,
          `Q ${midX.toFixed(1)},${midY.toFixed(1)} ${x0.toFixed(1)},${botY0.toFixed(1)}`,
          `C ${ctrlX0.toFixed(1)},${(totalHeight * 0.72).toFixed(1)} ${ctrlX0.toFixed(1)},${(totalHeight * 0.34).toFixed(1)} ${x0.toFixed(1)},0`,
          "Z",
        ].join(" ");

        pathEl.setAttribute("d", d);
      });
    };

    updateCurtains(0);

    const isMobile = window.innerWidth < 640;
    const openDuration = isMobile ? 1.25 : 1.65;
    const state = { progress: 0 };

    const ctx = gsap.context(() => {
      gsap.to(state, {
        progress: 1,
        duration: openDuration,
        delay: 0.25,
        ease: "power2.inOut",
        onUpdate: () => updateCurtains(state.progress),
        onComplete: () => {
          setRevealComplete(true);
        },
      });
    }, showcaseRef);

    return () => {
      ctx.revert();
    };
  }, []);

  // Gentle continuous floating animation after both curtains have completely opened
  useEffect(() => {
    if (!revealComplete || !imageRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        y: -12,
        duration: 2.2,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
    }, showcaseRef);

    return () => ctx.revert();
  }, [revealComplete]);

  return (
    <section className="w-full overflow-x-hidden bg-white px-5 sm:px-8 lg:px-10">
      <div className="mx-auto grid min-h-[540px] max-w-[1260px] grid-cols-1 items-center gap-10 py-14 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12 lg:py-12">
        {/* LEFT CONTENT */}
        <div className="max-w-[540px]">
          <h1 className="text-[38px] font-extrabold leading-[1.13] tracking-[-1.5px] text-[#064E38] sm:text-[44px] lg:text-[49px]">
            Run your finance
            <br />
            business without
            <br />
            <span className="text-[#C65A19]">paper and pen</span>
          </h1>

          <p className="mt-5 max-w-[520px] text-[16px] leading-[1.75] text-[#52645e] sm:text-[17px]">
            NidhiPay handles customers, loans, EMI collections, vehicles, ledger
            and reminders in one place, so your team spends less time on
            registers and more time growing the business.
          </p>

          <div className="mt-7 flex flex-col gap-4 sm:flex-row">
            <a
              href="#walkthrough"
              onClick={(e) => {
                e.preventDefault();
                const target = document.querySelector("#walkthrough");
                if (target) {
                  target.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="inline-flex items-center justify-center gap-3 rounded-full border border-[#e87519] bg-gradient-to-b from-[#ff9a35] to-[#f36c0b] px-6 py-3.5 text-[15px] font-semibold text-[#21170e] shadow-[0_4px_0_#d65b08] transition-all duration-200 hover:-translate-y-1"
            >
              <Play size={16} fill="currentColor" />
              Watch Walkthrough
            </a>

            <a
              href="/book-demo"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate("/book-demo");
                }
              }}
              className="inline-flex items-center justify-center gap-3 rounded-full border-2 border-[#f36c0b] bg-white px-6 py-3.5 text-[15px] font-semibold text-[#064E38] shadow-[0_0_16px_rgba(243,108,11,0.28)] transition-all duration-200 hover:-translate-y-1 hover:border-[#e87519] hover:bg-[#fff8f1] hover:shadow-[0_0_24px_rgba(243,108,11,0.45),0_6px_16px_rgba(243,108,11,0.15)]"
            >
              <Calendar size={18} />
              Book a Free Demo
            </a>
          </div>
        </div>

        {/* RIGHT PRODUCT SHOWCASE WITH DOUBLE-SIDED CURTAIN REVEAL */}
        <div
          ref={showcaseRef}
          className="relative mx-auto w-full max-w-[680px] select-none lg:max-w-[740px]"
        >
          {/* Stationary Product Showcase Image Underneath Curtains */}
          <img
            ref={imageRef}
            src={heroImage}
            alt="NidhiPay web and mobile product showcase"
            className="block h-auto w-full object-contain will-change-transform"
            draggable="false"
          />

          {/* Double-Sided Deep Forest-Green Theatre Curtains */}
          {!revealComplete && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[20px]"
            >
              <svg
                viewBox="0 0 500 400"
                preserveAspectRatio="none"
                className="h-full w-full drop-shadow-[0_10px_22px_rgba(4,40,28,0.30)]"
              >
                <defs>
                  <linearGradient
                    id="curtainPleatDark"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="0"
                  >
                    <stop offset="0%" stopColor="#032E21" />
                    <stop offset="50%" stopColor="#064E38" />
                    <stop offset="100%" stopColor="#043A2A" />
                  </linearGradient>
                  <linearGradient
                    id="curtainPleatLight"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="0"
                  >
                    <stop offset="0%" stopColor="#054431" />
                    <stop offset="50%" stopColor="#097352" />
                    <stop offset="100%" stopColor="#054431" />
                  </linearGradient>
                </defs>

                {/* Left Curtain Panel */}
                <g>
                  {Array.from({ length: SIDE_PLEAT_COUNT }).map((_, index) => (
                    <path
                      key={`left-${index}`}
                      ref={(el) => {
                        leftPleatRefs.current[index] = el;
                      }}
                      fill={
                        index % 2 === 0
                          ? "url(#curtainPleatDark)"
                          : "url(#curtainPleatLight)"
                      }
                    />
                  ))}
                </g>

                {/* Right Curtain Panel */}
                <g>
                  {Array.from({ length: SIDE_PLEAT_COUNT }).map((_, index) => (
                    <path
                      key={`right-${index}`}
                      ref={(el) => {
                        rightPleatRefs.current[index] = el;
                      }}
                      fill={
                        index % 2 === 0
                          ? "url(#curtainPleatLight)"
                          : "url(#curtainPleatDark)"
                      }
                    />
                  ))}
                </g>
              </svg>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
