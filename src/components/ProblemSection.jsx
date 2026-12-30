import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BookOpen,
  Search,
  Bell,
  Calculator,
  Database,
  CalendarClock,
  FileCheck,
  ChartNoAxesCombined,
  ArrowRight,
  Check,
  X,
  ShieldCheck,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const problems = [
  { icon: BookOpen, text: "Notebooks for customer details" },
  { icon: Search, text: "Hard-to-find old records" },
  { icon: Bell, text: "Missed follow-ups and overdue payments" },
  { icon: Calculator, text: "Manual balance calculation" },
];

const solutions = [
  {
    icon: Database,
    title: "One searchable system",
    description: "Find everything instantly.",
  },
  {
    icon: CalendarClock,
    title: "Automatic EMI schedules",
    description: "Set and track with ease.",
  },
  {
    icon: FileCheck,
    title: "Complete loan history",
    description: "Access every record in a few clicks.",
  },
  {
    icon: Bell,
    title: "Overdue alerts with SMS",
    description: "Never miss a payment.",
    notification: true,
  },
  {
    icon: ChartNoAxesCombined,
    title: "Automatically updated balances",
    description: "Always stay accurate.",
  },
];

export default function ProblemSection() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const beforeRef = useRef(null);
  const problemRefs = useRef([]);
  const arrowRef = useRef(null);
  const afterRef = useRef(null);
  const chartCardRef = useRef(null);
  const barRefs = useRef([]);
  const lineRef = useRef(null);
  const lineArrowRef = useRef(null);
  const solutionRefs = useRef([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(headingRef.current, { y: 32, opacity: 0 });
      gsap.set(beforeRef.current, { x: -32, opacity: 0 });
      gsap.set(problemRefs.current, { x: -20, opacity: 0 });
      gsap.set(arrowRef.current, { x: -22, scale: 0.6, opacity: 0 });
      gsap.set(afterRef.current, { scale: 0.94, opacity: 0 });
      gsap.set(chartCardRef.current, { y: 24, scale: 0.94, opacity: 0 });
      gsap.set(barRefs.current, { scaleY: 0, transformOrigin: "50% 100%" });
      gsap.set(lineRef.current, { strokeDashoffset: 250 });
      gsap.set(lineArrowRef.current, { opacity: 0 });
      gsap.set(solutionRefs.current, { y: 28, opacity: 0 });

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
        duration: 0.6,
        ease: "power3.out",
      })
        .to(
          beforeRef.current,
          {
            x: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power3.out",
          },
          "-=0.3"
        )
        .to(
          problemRefs.current,
          {
            x: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.08,
            ease: "power2.out",
          },
          "-=0.3"
        )
        .to(
          arrowRef.current,
          {
            x: 0,
            scale: 1,
            opacity: 1,
            duration: 0.45,
            ease: "back.out(1.7)",
          },
          "-=0.25"
        )
        .to(
          afterRef.current,
          {
            scale: 1,
            opacity: 1,
            duration: 0.55,
            ease: "power2.out",
          },
          "-=0.25"
        )
        .to(
          chartCardRef.current,
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
          },
          "-=0.35"
        )
        .to(
          barRefs.current,
          {
            scaleY: 1,
            duration: 0.45,
            stagger: 0.06,
            ease: "power2.out",
          },
          "-=0.25"
        )
        .to(
          lineRef.current,
          {
            strokeDashoffset: 0,
            duration: 0.85,
            ease: "power2.inOut",
          },
          "-=0.25"
        )
        .to(
          lineArrowRef.current,
          {
            opacity: 1,
            duration: 0.2,
          },
          "-=0.1"
        )
        .to(
          solutionRefs.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: "power3.out",
          },
          0.35
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="problem"
      className="relative isolate overflow-hidden bg-white px-5 py-16 sm:px-7 lg:px-10 lg:py-20"
    >
      {/* Subtle background accents */}
      <div className="pointer-events-none absolute -right-28 -top-32 -z-10 h-72 w-72 rounded-full bg-[#e6f3eb] opacity-70 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 -z-10 h-72 w-72 rounded-full bg-[#fff0e2] opacity-60 blur-3xl" />

      <div className="mx-auto max-w-[1320px]">
        {/* Heading */}
        <div ref={headingRef} className="mb-11 text-center">
          <div className="flex items-center justify-center gap-4">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#D9EEE5] sm:w-14"
            />
            <span className="inline-flex rounded-full bg-[#EAF8F2] px-5 py-1.5 text-xs font-semibold tracking-[2px] text-[#075B43]">
              THE TRANSFORMATION
            </span>
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#D9EEE5] sm:w-14"
            />
          </div>

          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[#064E38] sm:text-4xl lg:text-[46px]">
            From manual to{" "}
            <span className="text-[#C65A19]">manageable.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#65716a] sm:text-[15px]">
            Replace everyday financial challenges with smarter,
            simpler management using NidhiPay.
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 items-stretch gap-5 xl:grid-cols-[1fr_1.08fr]">
          {/* BEFORE AND AFTER PANEL */}
          <div className="relative min-h-[390px] overflow-hidden rounded-[26px] border border-[#e7ece8] bg-[#f5f7f5] shadow-[0_12px_35px_rgba(7,63,46,0.09)]">
            <div className="grid min-h-[390px] grid-cols-1 md:grid-cols-2">
              {/* BEFORE */}
              <div
                ref={beforeRef}
                className="flex flex-col px-3 py-5 sm:px-5 sm:py-6 lg:px-6"
              >
                <div className="mb-5 flex items-center gap-2.5 rounded-xl border border-[#e5e9e6] bg-white p-3">
                  <span className="h-3 w-3 shrink-0 rounded-full bg-[#a6afb0]" />

                  <div>
                    <h3 className="text-base font-bold text-[#34443e] sm:text-lg">
                      Before
                    </h3>
                    <p className="text-[10px] text-[#78827c] sm:text-xs">
                      Manual management
                    </p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-center gap-3">
                  {problems.map((problem, index) => {
                    const Icon = problem.icon;

                    return (
                      <div
                        key={problem.text}
                        ref={(el) => {
                          problemRefs.current[index] = el;
                        }}
                        className="flex min-h-[61px] items-center gap-2.5 rounded-xl border border-[#e9eeea] bg-white px-2.5 py-2.5 shadow-[0_3px_10px_rgba(0,0,0,0.035)] transition-colors duration-300 hover:border-[#f0d7c2] sm:gap-3 sm:px-3"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f1f3f1] text-[#75817a] sm:h-10 sm:w-10">
                          <Icon size={18} strokeWidth={1.9} />
                        </div>

                        <p className="text-[10px] font-medium leading-[1.5] text-[#48544d] sm:text-xs">
                          {problem.text}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 flex items-center gap-2 text-[9px] font-semibold tracking-[1.2px] text-[#8a938e] sm:text-[10px]">
                  <X size={14} className="text-[#d77955]" />
                  TIME-CONSUMING PROCESSES
                </div>
              </div>

              {/* AFTER */}
              <div
                ref={afterRef}
                className="relative flex flex-col overflow-hidden bg-[#07543a] px-3 py-5 text-white sm:px-5 sm:py-6 lg:px-6"
              >
                {/* Green background decoration */}
                <div className="pointer-events-none absolute -right-20 -top-16 h-56 w-56 rounded-full bg-[#16885b] opacity-50" />
                <div className="pointer-events-none absolute -bottom-28 -left-10 h-52 w-52 rounded-full bg-[#08764d] opacity-70" />

                {/* Orange accent */}
                <div className="absolute right-0 top-0 h-1 w-20 rounded-bl-full bg-[#f28a08]" />

                <div className="relative z-20 mb-5 flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/10 p-3 backdrop-blur-sm">
                  <span className="h-3 w-3 shrink-0 rounded-full bg-[#f58b08]" />

                  <div>
                    <h3 className="text-base font-bold sm:text-lg">
                      After
                    </h3>
                    <p className="text-[10px] text-white/75 sm:text-xs">
                      Smarter management
                    </p>
                  </div>
                </div>

                <div className="relative z-20 flex flex-1 flex-col justify-center">
                  {/* Chart Illustration */}
                  <div
                    ref={chartCardRef}
                    className="relative mx-auto w-[90%] max-w-[240px] rounded-[19px] border border-white/70 bg-white p-3 shadow-[0_12px_30px_rgba(0,0,0,0.18)]"
                  >
                    <div className="relative flex h-[100px] items-end justify-around gap-1.5 px-3 pb-2 pt-6">
                      {[20, 32, 45, 58, 75, 94].map((height, index) => (
                        <div
                          key={index}
                          ref={(el) => {
                            barRefs.current[index] = el;
                          }}
                          style={{ height: `${height}%` }}
                          className="w-[13%] origin-bottom rounded-t-sm bg-[#20a879]"
                        />
                      ))}

                      <svg
                        viewBox="0 0 220 100"
                        className="absolute inset-x-3 top-0 h-[76px] w-[calc(100%-24px)] overflow-visible"
                        fill="none"
                      >
                        <path
                          ref={lineRef}
                          d="M 8 85 Q 75 75 120 43 T 205 5"
                          stroke="#ed8528"
                          strokeWidth="5"
                          strokeLinecap="round"
                          strokeDasharray="250"
                        />
                        <path
                          ref={lineArrowRef}
                          d="M 187 8 L 207 4 L 201 24"
                          stroke="#ed8528"
                          strokeWidth="5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>

                      <div className="absolute -right-2 -top-3 flex h-8 w-8 items-center justify-center rounded-full border-[3px] border-white bg-[#159c68] text-white shadow-md">
                        <Check size={17} strokeWidth={3} />
                      </div>
                    </div>

                    <div className="absolute -bottom-4 -right-3 flex h-12 w-12 items-center justify-center rounded-2xl border-[3px] border-white bg-[#e9f7ef] text-[#078151] shadow-lg">
                      <ShieldCheck size={29} strokeWidth={2.2} />
                    </div>
                  </div>

                  <div className="mt-9 px-1">
                    <h3 className="text-center text-sm font-bold leading-snug text-white sm:text-base">
                      Full control. Effortless
                      <br />
                      financial management.
                    </h3>

                    <div className="mx-auto mt-3 h-[3px] w-14 rounded-full bg-[#f28a08]" />
                  </div>
                </div>

                <div className="relative z-20 mt-5 flex items-center gap-2 text-[9px] font-semibold tracking-[1.2px] text-[#b9e8d0] sm:text-[10px]">
                  <Check size={14} />
                  SMARTER FINANCIAL CONTROL
                </div>
              </div>
            </div>

            {/* Center Transformation Arrow */}
            <div
              ref={arrowRef}
              className="absolute left-1/2 top-1/2 z-30 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 rotate-90 items-center justify-center rounded-full border-[4px] border-white bg-[#f28a08] text-white shadow-[0_4px_15px_rgba(0,0,0,0.18)] sm:h-12 sm:w-12 md:rotate-0"
            >
              <ArrowRight size={22} strokeWidth={2.8} />
            </div>
          </div>

          {/* SOLUTION CARDS */}
          <div className="grid grid-cols-1 gap-3.5 min-[380px]:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;

              return (
                <div
                  key={solution.title}
                  ref={(el) => {
                    solutionRefs.current[index] = el;
                  }}
                  className="group relative flex min-h-[165px] flex-col justify-between overflow-hidden rounded-[21px] border border-[#dfeee4] bg-[#f5faf6] p-4 shadow-[0_7px_20px_rgba(7,63,46,0.08)] transition-[box-shadow,border-color,background-color,transform] duration-300 ease-out hover:-translate-y-2 hover:border-[#acd9bd] hover:bg-[#edf7f0] hover:shadow-[0_14px_28px_rgba(7,63,46,0.14)] sm:min-h-[180px] sm:p-5"
                >
                  {/* Small orange accent */}
                  <div className="absolute right-0 top-0 h-[3px] w-10 rounded-bl-full bg-[#ed8a32] opacity-80 transition-all duration-300 group-hover:w-16" />

                  {/* Icon */}
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-[15px] border border-[#d7eadf] bg-white text-[#12835b] shadow-[0_4px_12px_rgba(7,63,46,0.07)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#07543a] group-hover:text-white">
                    <Icon size={25} strokeWidth={2} />

                    {solution.notification && (
                      <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-[3px] border-white bg-[#ed8a32]" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="mt-5">
                    <h3 className="text-[13px] font-bold leading-[1.4] text-[#07513a] transition-colors duration-300 group-hover:text-[#C65A19] sm:text-[15px]">
                      {solution.title}
                    </h3>

                    <p className="mt-2 text-[11px] leading-[1.6] text-[#65736a] sm:text-xs">
                      {solution.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            transition-duration: 0.01ms !important;
            animation-duration: 0.01ms !important;
          }
        }
      `}</style>
    </section>
  );
}
