import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MessageCircle, Mail } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function LetsConnectSection() {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(cardRef.current, { y: 36, scale: 0.96, opacity: 0 });
      gsap.set(itemsRef.current, { y: 20, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          end: "bottom 15%",
          toggleActions: "restart reset restart reset",
        },
      });

      tl.to(cardRef.current, {
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 0.65,
        ease: "power3.out",
      }).to(
        itemsRef.current,
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.1,
          ease: "power2.out",
        },
        "-=0.35"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="lets-connect"
      className="w-full overflow-x-hidden bg-white px-5 pb-20 pt-4 sm:px-8 lg:px-12 lg:pb-24"
    >
      <div className="mx-auto max-w-[1040px]">
        <div
          ref={cardRef}
          className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#075B43] via-[#064E38] to-[#053D2C] p-8 text-white shadow-[0_20px_45px_-14px_rgba(7,91,67,0.32)] sm:p-10 lg:p-14"
        >
          {/* Subtle Decorative Gradient Circles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full bg-[#10966B]/25 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -left-12 h-48 w-48 rounded-full bg-[#F28C28]/15 blur-2xl"
          />

          {/* Abstract Curved Decorative Lines */}
          <svg
            viewBox="0 0 260 180"
            className="pointer-events-none absolute bottom-0 right-0 h-44 w-60 opacity-20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M20 170C75 110 140 135 205 60C228 34 246 18 260 10"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M60 178C110 128 165 148 225 84C240 68 252 58 260 52"
              stroke="#FF9B45"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle cx="205" cy="60" r="4" fill="#FF9B45" />
          </svg>

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-[540px]">
              <div
                ref={(el) => {
                  itemsRef.current[0] = el;
                }}
                className="flex items-center gap-3"
              >
                <span
                  aria-hidden="true"
                  className="h-px w-6 bg-[#D9EEE5]/45 sm:w-10"
                />
                <span className="inline-flex rounded-full bg-[#EAF8F2] px-5 py-1.5 text-xs font-semibold tracking-[2px] text-[#075B43]">
                  LET&apos;S CONNECT
                </span>
                <span
                  aria-hidden="true"
                  className="h-px w-6 bg-[#D9EEE5]/45 sm:w-10"
                />
              </div>

              <h2
                ref={(el) => {
                  itemsRef.current[1] = el;
                }}
                className="mt-5 text-2xl font-bold leading-[1.25] tracking-tight text-white sm:text-3xl lg:text-[36px]"
              >
                Let&apos;s build a better way to manage your{" "}
                <span className="text-[#FF9B45]">finance business.</span>
              </h2>

              <p
                ref={(el) => {
                  itemsRef.current[2] = el;
                }}
                className="mt-4 text-[15px] leading-[1.75] text-white/85 sm:text-[16px]"
              >
                Have questions about NidhiPay? Our team is ready to help you
                find the right solution.
              </p>
            </div>

            {/* Existing Contact CTA Buttons */}
            <div
              ref={(el) => {
                itemsRef.current[3] = el;
              }}
              className="flex flex-col gap-3.5 sm:flex-row lg:flex-col xl:flex-row"
            >
              <a
                href="https://wa.me/917373114666"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#FF922E] px-6 py-3.5 text-[15px] font-semibold text-[#21170e] shadow-[0_8px_20px_-6px_rgba(255,146,46,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff831b]"
              >
                <MessageCircle size={18} className="shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href="mailto:kavivarthini@yazhsey.in"
                className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-[15px] font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/15"
              >
                <Mail size={18} className="shrink-0 text-[#FFB36F]" />
                <span>Send an Email</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
