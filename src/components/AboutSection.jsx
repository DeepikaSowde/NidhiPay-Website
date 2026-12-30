import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Settings,
  Users,
  ShieldCheck,
  Globe,
  ChevronRight,
  TrendingUp,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    text: "Admins manage loans, ledger and settings",
    icon: Settings,
    tone: "green",
  },
  {
    text: "Collection agents work with their own access",
    icon: Users,
    tone: "orange",
  },
  {
    text: "Role-based access control for every user",
    icon: ShieldCheck,
    tone: "green",
  },
  {
    text: "Web and mobile in Tamil or English",
    icon: Globe,
    tone: "orange",
  },
];

export default function AboutSection() {
  const sectionRef = useRef(null);
  const labelRef = useRef(null);
  const headingTextRef = useRef(null);
  const leftCardRef = useRef(null);
  const flipperRef = useRef(null);
  const rightCardRef = useRef(null);
  const featureRowRefs = useRef([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(labelRef.current, { y: 20, opacity: 0 });
      gsap.set(headingTextRef.current, { y: 28, opacity: 0 });
      gsap.set(leftCardRef.current, { y: 36, opacity: 0 });
      gsap.set(rightCardRef.current, { y: 36, opacity: 0 });
      gsap.set(featureRowRefs.current, { x: 20, opacity: 0 });

      // Section-wise scroll-triggered entrance
      const entranceTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          end: "bottom 15%",
          toggleActions: "restart reset restart reset",
        },
      });

      entranceTl
        .to(labelRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.45,
          ease: "power3.out",
        })
        .to(
          headingTextRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power3.out",
          },
          "-=0.25"
        )
        .to(
          leftCardRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.25"
        )
        .to(
          rightCardRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.45"
        )
        .to(
          featureRowRefs.current,
          {
            x: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.09,
            ease: "power2.out",
          },
          "-=0.35"
        );

      // Automatic 360-degree 3D Y-axis card flip repeating at intervals while in view
      const flipTl = gsap.timeline({
        repeat: -1,
        repeatDelay: 3,
        delay: 0.9,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          end: "bottom 15%",
          toggleActions: "restart reset restart reset",
        },
      });

      flipTl.fromTo(
        flipperRef.current,
        { rotationY: 0 },
        {
          rotationY: 360,
          duration: 1.8,
          ease: "power2.inOut",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full overflow-hidden bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-24"
    >
      {/* Subtle Mint Decorative Background Shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-16 h-64 w-64 rounded-full bg-[#EAF8F2]/80 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -right-24 h-72 w-72 rounded-full bg-[#EAF8F2]/80 blur-2xl"
      />

      <div className="relative mx-auto max-w-[1160px]">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-[720px] text-center">
          <div ref={labelRef} className="flex items-center justify-center gap-4">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#D9EEE5] sm:w-14"
            />
            <span className="inline-flex rounded-full bg-[#EAF8F2] px-5 py-1.5 text-xs font-semibold tracking-[2px] text-[#075B43]">
              ABOUT NIDHIPAY
            </span>
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#D9EEE5] sm:w-14"
            />
          </div>

          <div ref={headingTextRef}>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#064E38] sm:text-4xl lg:text-[42px]">
              What Is <span className="text-[#C65A19]">NidhiPay?</span>
            </h2>

            <p className="mt-3.5 text-[15px] leading-relaxed text-[#52645e] sm:text-[16px]">
              A smart and simple web &amp; mobile application for finance
              companies of every size.
            </p>
          </div>
        </div>

        {/* Two-Column Layout */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[1.25fr_0.95fr]">
          {/* LEFT - DEEP EMERALD INFORMATION CARD WITH AUTOMATIC 360° 3D FLIP */}
          <div
            ref={leftCardRef}
            style={{ perspective: "1200px" }}
            className="flex"
          >
            <div
              ref={flipperRef}
              style={{
                transformStyle: "preserve-3d",
                backfaceVisibility: "visible",
              }}
              className="relative flex w-full flex-col justify-center overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#064b36] via-[#075B43] to-[#053d2c] p-7 text-white shadow-[0_20px_45px_-14px_rgba(6,75,54,0.34),0_6px_16px_rgba(6,75,54,0.14)] sm:p-10"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-[#10966B]/25 blur-3xl"
              />

              <div className="relative z-10">
                <h3 className="text-2xl font-bold tracking-tight text-white sm:text-[28px]">
                  What Is <span className="text-[#F28C28]">NidhiPay?</span>
                </h3>

                <p className="mt-4 text-[14px] leading-[1.8] text-white/85 sm:text-[15px]">
                  NidhiPay is a web and mobile application for finance companies
                  of every size. From adding a customer and creating a loan to
                  collecting EMIs, tracking the ledger and reporting, it covers
                  the day-to-day work of your lending business. It is built for
                  vehicle financing, with every vehicle tracked as an asset
                  against its loan.
                </p>

                <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2 text-xs font-semibold text-white/95 backdrop-blur-sm sm:text-[13px]">
                  <TrendingUp size={15} className="text-[#F28C28]" />
                  <span>Smarter Finance. Stronger Business.</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT - WHITE NEUMORPHIC + GLASSMORPHIC FEATURES CARD */}
          <div
            ref={rightCardRef}
            className="flex flex-col justify-center rounded-[28px] border border-[#E2EFE8] bg-white/95 p-5 shadow-[8px_14px_30px_rgba(6,75,54,0.08),-6px_-6px_20px_rgba(255,255,255,0.9),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-sm sm:p-7"
          >
            <div className="divide-y divide-[#EDF4F0]">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                const isGreen = feature.tone === "green";

                return (
                  <div
                    key={feature.text}
                    ref={(el) => {
                      featureRowRefs.current[index] = el;
                    }}
                    className="group flex items-center justify-between gap-4 rounded-xl px-2 py-4 transition-colors duration-300 first:pt-2 last:pb-2 hover:bg-[#F6FBF8]"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-white/80 shadow-[0_4px_12px_rgba(7,91,67,0.08),inset_0_1px_0_rgba(255,255,255,0.9)] transition-transform duration-200 group-hover:scale-105 ${
                          isGreen
                            ? "bg-[#EAF8F2] text-[#087653]"
                            : "bg-[#FFF2E5] text-[#F28C28]"
                        }`}
                      >
                        <Icon size={20} strokeWidth={2.1} />
                      </div>

                      <p className="text-[14px] font-medium leading-snug text-[#164c39] sm:text-[15px]">
                        {feature.text}
                      </p>
                    </div>

                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EAF8F2] text-[#087653] transition-transform duration-200 group-hover:translate-x-0.5">
                      <ChevronRight size={15} strokeWidth={2.4} />
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
