import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FileText,
  CalendarDays,
  BellRing,
  Zap,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  { icon: FileText, title: "Zero Paper Registers" },
  { icon: CalendarDays, title: "Automatic EMI Tracking" },
  { icon: BellRing, title: "Instant Overdue Alerts" },
  { icon: Zap, title: "Live Balances" },
];

const Highlights = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(headingRef.current, { y: 40, opacity: 0 });
      gsap.set(cardRefs.current, { x: -64, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          end: "bottom 15%",
          toggleActions: "restart reset restart reset",
        },
      });

      tl.to(headingRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.75,
        ease: "power3.out",
      }).to(
        cardRefs.current,
        {
          x: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.16,
          ease: "power3.out",
        },
        "-=0.45"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-x-hidden bg-white px-5 py-20 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">
        {/* Heading */}
        <div ref={headingRef} className="mb-14 text-center">
          <div className="flex items-center justify-center gap-4">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#D9EEE5] sm:w-14"
            />
            <span className="inline-flex rounded-full bg-[#EAF8F2] px-5 py-1.5 text-xs font-semibold tracking-[2px] text-[#075B43]">
              HIGHLIGHTS
            </span>
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#D9EEE5] sm:w-14"
            />
          </div>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#064E38] sm:text-4xl">
            Why <span className="text-[#C65A19]">NidhiPay</span>
          </h2>
        </div>

        {/* Animated Cards */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className="group flex min-h-[205px] flex-col items-center justify-center rounded-[26px] border border-[#e5ebe7] bg-white px-5 py-8 text-center
                  shadow-[8px_8px_20px_rgba(0,0,0,0.16),-5px_-5px_16px_rgba(0,0,0,0.04)]
                  transition-[box-shadow,transform] duration-300 ease-out
                  hover:-translate-y-3
                  hover:shadow-[12px_16px_28px_rgba(0,0,0,0.22),-5px_-5px_16px_rgba(0,0,0,0.04)]"
              >
                {/* Animated Icon */}
                <div
                  className="mb-6 flex h-[62px] w-[62px] items-center justify-center rounded-[19px] bg-[#fff2e7] text-[#d96518]
                    shadow-[4px_5px_12px_rgba(0,0,0,0.16)]
                    transition-all duration-500
                    group-hover:rotate-6
                    group-hover:scale-110
                    group-hover:bg-[#ffdfc4]"
                >
                  <Icon
                    size={28}
                    strokeWidth={1.9}
                    style={{ animationDelay: `${index * 200}ms` }}
                    className="highlight-icon-blink transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Heading */}
                <h3 className="text-[17px] font-bold leading-snug text-[#073f2d] transition-colors duration-300 group-hover:text-[#C65A19] sm:text-lg">
                  {item.title}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
