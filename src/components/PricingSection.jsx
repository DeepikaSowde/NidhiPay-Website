import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Crown,
  Star,
  Smartphone,
  Globe,
  Monitor,
  MessageCircle,
  ShieldCheck,
  Headphones,
  ArrowRight,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ORBIT_RADIUS_PCT = 39;
const ORBIT_CIRCUMFERENCE = 2 * Math.PI * ORBIT_RADIUS_PCT;

const orbitFeatures = [
  { icon: Smartphone, label: "Mobile App Access", angleDeg: -90 },
  { icon: Globe, label: "Web Portal Access", angleDeg: -30 },
  { icon: Monitor, label: "Desktop Access", angleDeg: 30 },
  { icon: MessageCircle, label: "WhatsApp Instant Messaging", angleDeg: 90 },
  { icon: ShieldCheck, label: "Secure & Reliable", angleDeg: 150 },
  { icon: Headphones, label: "Dedicated Support", angleDeg: 210 },
].map((item) => {
  const rad = (item.angleDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);

  return {
    ...item,
    left: `${(50 + ORBIT_RADIUS_PCT * cos).toFixed(4)}%`,
    top: `${(50 + ORBIT_RADIUS_PCT * sin).toFixed(4)}%`,
    fromX: Math.round(-80 * cos),
    fromY: Math.round(-80 * sin),
  };
});

export default function PricingSection() {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const headerRef = useRef(null);
  const offerBadgeRef = useRef(null);
  const centerCircleRef = useRef(null);
  const orbitRingRef = useRef(null);
  const orbitGlowRef = useRef(null);
  const nodeRefs = useRef([]);
  const ctaRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !sectionRef.current) {
      return;
    }

    const sectionEl = sectionRef.current;
    const headerEl = headerRef.current;
    const offerBadgeEl = offerBadgeRef.current;
    const centerCircleEl = centerCircleRef.current;
    const orbitRingEl = orbitRingRef.current;
    const orbitGlowEl = orbitGlowRef.current;
    const ctaEl = ctaRef.current;
    const validNodes = nodeRefs.current.filter(Boolean);

    if (
      !headerEl ||
      !offerBadgeEl ||
      !centerCircleEl ||
      !orbitRingEl ||
      !orbitGlowEl ||
      !ctaEl ||
      validNodes.length === 0
    ) {
      return;
    }

    let isActive = true;
    let floatTween = null;
    let syncTl = null;

    const killAmbient = () => {
      floatTween?.kill();
      floatTween = null;
      syncTl?.kill();
      syncTl = null;
    };

    const resetAmbient = () => {
      killAmbient();
      if (!isActive) return;

      if (offerBadgeRef.current) {
        gsap.set(offerBadgeRef.current, { y: 0 });
      }
      if (orbitGlowRef.current) {
        gsap.set(orbitGlowRef.current, { opacity: 0, strokeDashoffset: 0 });
      }
      const currentNodes = nodeRefs.current.filter(Boolean);
      if (currentNodes.length > 0) {
        gsap.set(currentNodes, { clearProps: "borderColor,boxShadow,y" });
      }
    };

    const ctx = gsap.context(() => {
      gsap.set(headerEl, { y: 16, opacity: 0 });
      gsap.set(offerBadgeEl, {
        scale: 0.8,
        rotation: 6,
        opacity: 0,
      });
      gsap.set(centerCircleEl, { scale: 0.8, opacity: 0 });
      gsap.set(orbitRingEl, {
        strokeDashoffset: ORBIT_CIRCUMFERENCE,
      });
      gsap.set(orbitGlowEl, { opacity: 0 });
      gsap.set(validNodes, { scale: 0.78, opacity: 0 });
      gsap.set(ctaEl, { y: 14, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 82%",
          end: "bottom 15%",
          toggleActions: "restart reset restart reset",
          onLeave: resetAmbient,
          onLeaveBack: resetAmbient,
        },
        onComplete: () => {
          if (!isActive) return;
          resetAmbient();

          if (offerBadgeRef.current) {
            floatTween = gsap.to(offerBadgeRef.current, {
              y: -4,
              duration: 2.4,
              yoyo: true,
              repeat: -1,
              ease: "sine.inOut",
            });
          }

          if (orbitGlowRef.current) {
            gsap.to(orbitGlowRef.current, {
              opacity: 0.95,
              duration: 0.5,
            });

            const cycleDuration = 6;
            syncTl = gsap.timeline({ repeat: -1 });

            syncTl.fromTo(
              orbitGlowRef.current,
              { strokeDashoffset: 0 },
              {
                strokeDashoffset: -ORBIT_CIRCUMFERENCE,
                duration: cycleDuration,
                ease: "none",
              },
              0
            );

            nodeRefs.current.forEach((nodeEl, index) => {
              if (!nodeEl) return;
              const triggerTime = (index / orbitFeatures.length) * cycleDuration;

              syncTl.to(
                nodeEl,
                {
                  scale: 1.07,
                  y: -2.5,
                  borderColor: "#10B981",
                  boxShadow:
                    "0 12px 26px rgba(8,118,83,0.22), 0 0 18px rgba(16,185,129,0.28)",
                  duration: 0.42,
                  yoyo: true,
                  repeat: 1,
                  ease: "sine.inOut",
                },
                triggerTime
              );
            });
          }
        },
      });

      // 1. Pricing heading and description fade in with slight upward movement
      tl.to(headerEl, {
        y: 0,
        opacity: 1,
        duration: 0.45,
        ease: "power3.out",
      })
        // 2. Yearly Offer badge appears with subtle scale animation
        .to(
          offerBadgeEl,
          {
            scale: 1,
            opacity: 1,
            duration: 0.38,
            ease: "power3.out",
          },
          "-=0.25"
        )
        // 3. Central pricing circle smoothly scales into view
        .to(
          centerCircleEl,
          {
            scale: 1,
            opacity: 1,
            duration: 0.48,
            ease: "power3.out",
          },
          "-=0.2"
        )
        // 4. Circular connecting line draws progressively
        .to(
          orbitRingEl,
          {
            strokeDashoffset: 0,
            duration: 0.85,
            ease: "power2.inOut",
          },
          "-=0.25"
        )
        // 5. Six feature circles appear sequentially with subtle scale and fade
        .to(
          validNodes,
          {
            scale: 1,
            opacity: 1,
            duration: 0.36,
            stagger: 0.08,
            ease: "power2.out",
          },
          "-=0.5"
        )
        // 6. Discuss Your Plan button fades in from below
        .to(
          ctaEl,
          {
            y: 0,
            opacity: 1,
            duration: 0.38,
            ease: "power2.out",
          },
          "-=0.15"
        );
    }, sectionEl);

    return () => {
      isActive = false;
      killAmbient();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="relative w-full overflow-hidden bg-[#F7FCF9] px-4 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      {/* Top Shallow Curved Divider with Orange Gradient Border */}
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-12 w-full sm:h-16"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="pricingTopOrange" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F58220" stopOpacity="0.35" />
            <stop offset="25%" stopColor="#F58220" />
            <stop offset="55%" stopColor="#F9A65A" />
            <stop offset="80%" stopColor="#F58220" />
            <stop offset="100%" stopColor="#F9A65A" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        <path
          d="M0,0 L1440,0 L1440,22 C1120,62 320,62 0,22 Z"
          fill="#FFFFFF"
        />
        <path
          d="M0,22 C320,62 1120,62 1440,22"
          stroke="url(#pricingTopOrange)"
          strokeWidth="6"
          strokeOpacity="0.22"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M0,22 C320,62 1120,62 1440,22"
          stroke="url(#pricingTopOrange)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Bottom Shallow Curved Divider with Orange Gradient Border */}
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-12 w-full sm:h-16"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="pricingBotOrange" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F9A65A" stopOpacity="0.35" />
            <stop offset="25%" stopColor="#F58220" />
            <stop offset="55%" stopColor="#F9A65A" />
            <stop offset="80%" stopColor="#F58220" />
            <stop offset="100%" stopColor="#F58220" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        <path
          d="M0,72 L1440,72 L1440,50 C1120,10 320,10 0,50 Z"
          fill="#FFFFFF"
        />
        <path
          d="M0,50 C320,10 1120,10 1440,50"
          stroke="url(#pricingBotOrange)"
          strokeWidth="6"
          strokeOpacity="0.22"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M0,50 C320,10 1120,10 1440,50"
          stroke="url(#pricingBotOrange)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Circular Pricing Card Container (dimensions unchanged) */}
      <div className="relative z-10 mx-auto max-w-[490px]">
        {/* Enhanced Floating Orange Yearly Offer Badge */}
        <div
          ref={offerBadgeRef}
          className="absolute -right-1 -top-5 z-30 sm:-right-4 sm:-top-6"
        >
          <div className="rounded-2xl border border-white/30 bg-gradient-to-br from-[#FFA834] via-[#FF7D14] to-[#E55B00] px-4 py-2.5 text-center text-white shadow-[0_14px_28px_-4px_rgba(255,125,20,0.58),0_0_18px_rgba(255,168,52,0.35)]">
            <div className="flex items-center justify-center gap-1.5 text-[13px] font-extrabold tracking-wide">
              <Star size={13} fill="currentColor" />
              <span>Yearly Offer</span>
            </div>
            <div className="mt-1 inline-block rounded-full bg-white px-3 py-0.5 text-[11px] font-extrabold text-[#C24D00] shadow-xs">
              Save ₹2,000
            </div>
          </div>
        </div>

        <div
          ref={cardRef}
          className="relative overflow-hidden rounded-[30px] border border-[#DCEEE4] bg-gradient-to-b from-white via-[#F9FDFA] to-[#F0F9F4] px-4 pb-5 pt-5 shadow-[0_14px_34px_-10px_rgba(245,130,32,0.18),0_26px_58px_-14px_rgba(242,140,40,0.22),0_0_24px_rgba(249,166,90,0.12),0_8px_20px_-8px_rgba(6,78,56,0.08)] transition-shadow duration-300 hover:shadow-[0_16px_38px_-10px_rgba(245,130,32,0.24),0_30px_64px_-12px_rgba(242,140,40,0.28),0_0_30px_rgba(249,166,90,0.18),0_10px_24px_-8px_rgba(6,78,56,0.10)] min-[380px]:px-5 sm:px-8 sm:pb-6 sm:pt-6"
        >
          {/* Subtle Internal Ambient Gradients & Curved Decorative Lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
          >
            {/* Soft green ambient glow behind orbit */}
            <div className="absolute left-1/2 top-[54%] h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#10B981]/[0.09] blur-3xl sm:h-[360px] sm:w-[360px]" />
            {/* Subtle orange & mint corner glows */}
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#FF9A35]/[0.09] blur-2xl" />
            <div className="absolute -bottom-14 -left-14 h-44 w-44 rounded-full bg-[#087653]/[0.07] blur-2xl" />

            {/* Delicate curved decorative lines inside card corners */}
            <svg
              viewBox="0 0 490 620"
              preserveAspectRatio="none"
              className="h-full w-full"
              fill="none"
            >
              <path
                d="M-20,120 C80,60 190,115 290,30"
                stroke="#087653"
                strokeOpacity="0.08"
                strokeWidth="1.5"
              />
              <path
                d="M280,580 C360,510 430,545 510,470"
                stroke="#F58220"
                strokeOpacity="0.14"
                strokeWidth="1.5"
              />
              <circle cx="432" cy="146" r="3" fill="#F58220" fillOpacity="0.3" />
              <circle cx="48" cy="512" r="3.5" fill="#087653" fillOpacity="0.22" />
            </svg>
          </div>

          {/* Card Header */}
          <div ref={headerRef} className="relative z-10 pr-20 sm:pr-24">
            <div className="flex items-center gap-2 sm:gap-3">
              <span
                aria-hidden="true"
                className="h-px w-4 bg-[#D9EEE5] sm:w-8"
              />
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF8F2] px-4 py-1.5 text-xs font-semibold tracking-[2px] text-[#075B43] sm:px-5">
                <Crown size={12} className="text-[#E68A1E]" fill="currentColor" />
                <span>PRICING</span>
              </span>
              <span
                aria-hidden="true"
                className="h-px w-4 bg-[#D9EEE5] sm:w-8"
              />
            </div>

            <h2 className="mt-2.5 text-[24px] font-extrabold leading-[1.14] tracking-tight text-[#064E38] min-[380px]:text-[28px] sm:text-[33px]">
              Smart Pricing.
              <br />
              Greater <span className="text-[#E66B14]">Value.</span>
            </h2>

            <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#52645e] sm:text-[15.5px]">
              Invest in a smarter way to manage your finance business.
            </p>
          </div>

          {/* Symmetrical Circular Orbit Container */}
          <div className="relative z-10 mx-auto my-5 aspect-square w-full max-w-[295px] sm:my-6 sm:max-w-[380px]">
            {/* Thin Orange & Green Connecting Circular Outline + Subtle Decorative Rings */}
            <svg
              viewBox="0 0 100 100"
              className="pointer-events-none absolute inset-0 z-0 h-full w-full -rotate-90"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="orbitRingGrad"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#F58220" />
                  <stop offset="55%" stopColor="#F9A65A" />
                  <stop offset="100%" stopColor="#087653" />
                </linearGradient>
              </defs>

              {/* Subtle concentric dashed framing rings */}
              <circle
                cx="50"
                cy="50"
                r="28"
                stroke="#087653"
                strokeOpacity="0.14"
                strokeWidth="0.4"
                strokeDasharray="1.8 2.2"
              />
              <circle
                cx="50"
                cy="50"
                r="46"
                stroke="#F58220"
                strokeOpacity="0.14"
                strokeWidth="0.4"
                strokeDasharray="1.8 2.6"
              />

              {/* Main Orbit Ring */}
              <circle
                ref={orbitRingRef}
                cx="50"
                cy="50"
                r={ORBIT_RADIUS_PCT}
                stroke="url(#orbitRingGrad)"
                strokeWidth="0.95"
                strokeDasharray={ORBIT_CIRCUMFERENCE}
                strokeLinecap="round"
              />

              {/* Synchronized Animated Glowing Highlight Travelling Around Orbit */}
              <circle
                ref={orbitGlowRef}
                cx="50"
                cy="50"
                r={ORBIT_RADIUS_PCT}
                stroke="#FF9A35"
                strokeWidth="2.1"
                strokeDasharray={`28 ${ORBIT_CIRCUMFERENCE - 28}`}
                strokeLinecap="round"
              />
            </svg>

            {/* Central Price Circle */}
            <div
              style={{
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
              }}
              className="absolute z-20"
            >
              <div
                ref={centerCircleRef}
                className="flex h-[112px] w-[112px] flex-col items-center justify-center rounded-full border-2 border-[#BCEAD1] bg-gradient-to-b from-white via-[#F5FCF8] to-[#E6F7EE] text-center shadow-[0_12px_30px_-6px_rgba(8,118,83,0.22),0_0_28px_rgba(110,231,183,0.35)] sm:h-[144px] sm:w-[144px]"
              >
                <span className="text-[11.5px] font-bold text-[#6A7D74] line-through sm:text-[13.5px]">
                  ₹12,000
                </span>
                <span className="mt-0.5 text-[22px] font-extrabold leading-none tracking-tight text-[#064E38] sm:text-[30px]">
                  ₹10,000
                </span>
                <span className="mt-1 text-[10.5px] font-semibold text-[#087653] sm:text-[12.5px]">
                  / year
                </span>
              </div>
            </div>

            {/* Six Evenly Distributed Feature Nodes */}
            {orbitFeatures.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  style={{
                    left: item.left,
                    top: item.top,
                    transform: "translate(-50%, -50%)",
                  }}
                  className="absolute z-20 hover:z-30"
                >
                  <div
                    ref={(el) => {
                      nodeRefs.current[index] = el;
                    }}
                    className="group flex h-[60px] w-[60px] flex-col items-center justify-center rounded-full border border-[#DCEEE4] bg-white p-1 text-center shadow-[0_6px_16px_rgba(6,78,56,0.09)] transition-[border-color,box-shadow] duration-200 hover:scale-105 hover:border-[#F28C28]/60 hover:shadow-[0_10px_22px_rgba(6,78,56,0.14)] min-[380px]:h-[68px] min-[380px]:w-[68px] min-[380px]:p-1.5 sm:h-[88px] sm:w-[88px] sm:p-2"
                  >
                    <Icon
                      size={16}
                      strokeWidth={2}
                      className="mb-1 shrink-0 text-[#087653] transition-colors duration-200 group-hover:text-[#C65A19] sm:h-[19px] sm:w-[19px]"
                    />
                    <span className="text-[8.5px] font-bold leading-[1.15] text-[#064E38] sm:text-[10.5px]">
                      {item.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Single Prominent Green WhatsApp CTA */}
          <div ref={ctaRef} className="relative z-10 mt-1">
            <a
              href="https://wa.me/917373114666"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#087653] to-[#054D37] px-5 py-3 text-[15px] font-semibold text-white shadow-[0_10px_22px_-6px_rgba(6,78,56,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_26px_-6px_rgba(6,78,56,0.55)]"
            >
              <MessageCircle size={19} className="shrink-0" />
              <span>Discuss Your Plan</span>
              <ArrowRight size={17} className="shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
