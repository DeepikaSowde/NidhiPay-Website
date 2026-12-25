
import { useEffect, useRef, useState } from "react";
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
    title: "Full loan history in a few clicks",
    description: "Stay informed always.",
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
    description: "Always accurate.",
  },
];

export default function ProblemSection() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="problem"
      className="relative isolate overflow-hidden bg-white px-5 py-14 sm:px-7 lg:px-10 lg:py-[68px]"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-24 -top-36 -z-10 h-72 w-72 rounded-full border-[35px] border-[#e8f5ed] opacity-60" />

      <div className="dot-pattern pointer-events-none absolute left-8 top-24 -z-10 hidden h-24 w-32 opacity-40 md:block" />

      <div className="pointer-events-none absolute -bottom-36 -left-24 -z-10 h-64 w-64 rounded-full bg-[#b7e9d0] opacity-30 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 -right-20 -z-10 h-64 w-64 rounded-full bg-[#ffdfbd] opacity-35 blur-3xl" />

      <div className="mx-auto max-w-[1320px]">

        {/* Heading */}
        <div
          className={`mb-9 text-center transition-all duration-700 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#e7f5ed] px-5 py-2 text-[11px] tracking-[1.8px] text-[#176447] sm:text-xs">
            <span className="text-base text-[#ed870b]">✦</span>
            THE TRANSFORMATION
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#064E38] sm:text-4xl lg:text-[46px]">
            From manual to{" "}
            <span className="text-[#C65A19]">manageable.</span>
          </h2>

          <p className="mx-auto mt-3 max-w-3xl text-sm leading-6 text-[#59645f] sm:text-[15px]">
            Replace everyday financial challenges with smarter,
            simpler management using NidhiPay.
          </p>

          <div className="mx-auto mt-5 flex max-w-[400px] items-center justify-center gap-3">
            <span className="h-px flex-1 bg-[#e8e9e5]" />
            <span className="text-xl text-[#ed8a0b]">✦</span>
            <span className="h-px flex-1 bg-[#e8e9e5]" />
          </div>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 items-stretch gap-5 xl:grid-cols-[1fr_1.08fr]">

          {/* BEFORE AND AFTER PANEL */}
          <div
            className={`relative min-h-[390px] overflow-hidden rounded-[25px] border border-[#edf0ed] bg-[#eef1f5] shadow-[0_10px_30px_rgba(25,65,48,0.08)] transition-all duration-800 ${
              visible
                ? "translate-x-0 opacity-100"
                : "-translate-x-8 opacity-0"
            }`}
          >
            <div className="grid min-h-[390px] grid-cols-2">

              {/* BEFORE */}
              <div className="relative z-10 flex flex-col px-3 py-5 sm:px-5 sm:py-6 lg:px-6">

                <div className="mb-5 flex items-center gap-2.5 rounded-xl bg-white/65 p-2.5 sm:p-3">
                  <span className="h-4 w-4 shrink-0 rounded-full bg-[#b8bdc1]" />

                  <div>
                    <h3 className="text-base font-bold text-[#34444a] sm:text-lg">
                      Before
                    </h3>
                    <p className="text-[10px] text-[#56616a] sm:text-xs">
                      Manual management
                    </p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-center gap-2">
                  {problems.map((problem, index) => {
                    const Icon = problem.icon;

                    return (
                      <div
                        key={problem.text}
                        style={{
                          transitionDelay: `${400 + index * 110}ms`,
                        }}
                        className={`flex min-h-[58px] items-center gap-2.5 rounded-xl border border-white/60 bg-white/45 px-2.5 py-2 transition-all duration-600 hover:bg-white/90 sm:gap-3 sm:px-3 ${
                          visible
                            ? "translate-x-0 opacity-100"
                            : "-translate-x-5 opacity-0"
                        }`}
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/80 text-[#40525a] shadow-sm sm:h-9 sm:w-9">
                          <Icon size={18} />
                        </div>

                        <p className="text-[10px] leading-[1.45] text-[#39464c] sm:text-xs">
                          {problem.text}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 flex items-center gap-1.5 text-[9px] tracking-wider text-[#8b9498] sm:text-[10px]">
                  <X size={13} className="text-[#dc7379]" />
                  TIME-CONSUMING PROCESSES
                </div>
              </div>

              {/* AFTER */}
              <div className="relative flex flex-col overflow-hidden bg-[#07543a] px-3 py-5 text-white sm:px-5 sm:py-6 lg:px-6">

                <div className="pointer-events-none absolute -right-20 -top-16 h-56 w-56 rounded-full bg-[#16885b] opacity-60" />

                <div className="pointer-events-none absolute -bottom-28 -left-10 h-52 w-52 rounded-full bg-[#08764d] opacity-80" />

                {/* Curved divider */}
                <svg
                  className="pointer-events-none absolute -left-px top-0 z-10 h-full w-[43px]"
                  viewBox="0 0 43 390"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M 0 0 C 30 90, 42 155, 34 200 C 27 275, 18 335, 0 390 Z"
                    fill="#eef1f5"
                  />
                </svg>

                <div className="relative z-20 mb-5 flex items-center gap-2.5 rounded-xl bg-white/10 p-2.5 backdrop-blur-sm sm:p-3">
                  <span className="h-4 w-4 shrink-0 rounded-full bg-[#f58b08]" />

                  <div>
                    <h3 className="text-base font-bold sm:text-lg">
                      After
                    </h3>
                    <p className="text-[10px] text-white/85 sm:text-xs">
                      Smarter management
                    </p>
                  </div>
                </div>

                <div className="relative z-20 flex flex-1 flex-col justify-center">

                  {/* Chart illustration */}
                  <div
                    className={`relative mx-auto w-[90%] max-w-[240px] rounded-[19px] bg-[#f9fcf8] p-3 shadow-lg transition-all duration-700 ${
                      visible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-6 opacity-0"
                    }`}
                    style={{ transitionDelay: "700ms" }}
                  >
                    <div className="relative flex h-[100px] items-end justify-around gap-1.5 px-3 pb-2 pt-6">

                      {[20, 32, 45, 58, 75, 94].map((height, index) => (
                        <div
                          key={index}
                          style={{
                            height: `${height}%`,
                            transitionDelay: `${900 + index * 100}ms`,
                          }}
                          className={`w-[13%] rounded-t-sm bg-[#20a879] origin-bottom transition-transform duration-700 ${
                            visible ? "scale-y-100" : "scale-y-0"
                          }`}
                        />
                      ))}

                      <svg
                        viewBox="0 0 220 100"
                        className="absolute inset-x-3 top-0 h-[76px] w-[calc(100%-24px)] overflow-visible"
                        fill="none"
                      >
                        <path
                          d="M 8 85 Q 75 75 120 43 T 205 5"
                          stroke="#f18b16"
                          strokeWidth="5"
                          strokeLinecap="round"
                          strokeDasharray="250"
                          strokeDashoffset={visible ? "0" : "250"}
                          style={{
                            transition: "stroke-dashoffset 1.4s ease 1.1s",
                          }}
                        />
                        <path
                          d="M 187 8 L 207 4 L 201 24"
                          stroke="#f18b16"
                          strokeWidth="5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          opacity={visible ? 1 : 0}
                          style={{ transition: "opacity .4s 2s" }}
                        />
                      </svg>

                      <div className="absolute -right-2 -top-3 flex h-8 w-8 items-center justify-center rounded-full border-[3px] border-white bg-[#159c68] text-white shadow-md">
                        <Check size={17} strokeWidth={3} />
                      </div>
                    </div>

                    <div className="absolute -bottom-4 -right-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#078151] shadow-lg">
                      <ShieldCheck size={30} strokeWidth={2.2} />
                    </div>
                  </div>

                  <div className="mt-9 pr-1">
                    <h3 className="text-center text-sm font-bold leading-snug text-white sm:text-base">
                      Full control. Effortless
                      <br />
                      financial management.
                    </h3>

                    <div className="mx-auto mt-3 h-[3px] w-16 rounded-full bg-[#f28a08]" />
                  </div>
                </div>

                <div className="relative z-20 mt-4 flex items-center gap-1.5 text-[9px] tracking-wider text-[#a6e4c6] sm:text-[10px]">
                  <Check size={13} />
                  SMARTER FINANCIAL CONTROL
                </div>
              </div>
            </div>

            {/* Center Arrow */}
            <div className="absolute left-1/2 top-1/2 z-30 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[4px] border-white bg-white text-[#13a56c] shadow-lg sm:h-12 sm:w-12">
              <ArrowRight size={23} strokeWidth={2.8} />
            </div>
          </div>

          {/* SOLUTION BENTO GRID */}
          <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-3">

            {solutions.map((solution, index) => {
              const Icon = solution.icon;

              return (
                <div
                  key={solution.title}
                  style={{
                    transitionDelay: `${700 + index * 120}ms`,
                  }}
                  className={`group relative flex min-h-[165px] flex-col justify-between overflow-hidden rounded-[21px] border border-[#f0f1ed] bg-white p-4 shadow-[0_7px_20px_rgba(25,65,48,0.06)] transition-all duration-700 hover:-translate-y-1.5 hover:border-[#d9eee2] hover:shadow-[0_12px_25px_rgba(25,65,48,0.10)] sm:min-h-[180px] sm:p-5 ${
                    visible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-7 opacity-0"
                  }`}
                >
                  {/* Icon */}
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-[15px] bg-[#e8f5ed] text-[#15956a] transition-transform duration-300 group-hover:scale-105">
                    <Icon size={27} strokeWidth={2.1} />

                    {solution.notification && (
                      <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-[3px] border-[#e8f5ed] bg-[#f28a08]" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="mt-4 pr-5">
                    <h3 className="text-[13px] font-bold leading-[1.35] text-[#07513a] sm:text-[15px]">
                      {solution.title}
                    </h3>

                    <p className="mt-1.5 text-[11px] leading-[1.5] text-[#606a65] sm:text-xs">
                      {solution.description}
                    </p>
                  </div>

                  {/* Arrow */}
                  <div className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#f1f8f3] text-[#169568] transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-[#15956a] group-hover:text-white">
                    <ArrowRight size={16} strokeWidth={2.4} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .dot-pattern {
          background-image: radial-gradient(#a8d9c1 2px, transparent 2px);
          background-size: 19px 19px;
        }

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
