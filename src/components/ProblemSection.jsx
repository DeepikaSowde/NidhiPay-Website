
import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Search,
  CalendarDays,
  Bell,
  Calculator,
  Database,
  Check,
  X,
  ArrowRight,
  Clock,
} from "lucide-react";

const problems = [
  { icon: BookOpen, text: "Notebooks for customer details" },
  { icon: CalendarDays, text: "Manual EMI and due-date notes" },
  { icon: Search, text: "Hard-to-find old records" },
  { icon: Bell, text: "Missed follow-ups and overdue payments" },
  { icon: Calculator, text: "Manual balance calculation" },
];

const solutions = [
  { icon: Database, text: "One searchable system" },
  { icon: CalendarDays, text: "Automatic EMI schedules" },
  { icon: Search, text: "Full loan history in a few clicks" },
  { icon: Bell, text: "Overdue alerts with WhatsApp and SMS reminders" },
  { icon: Check, text: "Automatically updated balances and ledger" },
];

const ProblemSection = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.25,
      }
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
      className="w-full overflow-hidden bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-[1120px]">

        {/* Section Heading */}
        <div
          className={`mb-12 text-center transition-all duration-700 ease-out ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <span className="inline-flex rounded-full bg-[#eaf6ed] px-5 py-2 text-xs font-bold tracking-[2px] text-[#176447]">
            THE TRANSFORMATION
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#073f2d] sm:text-4xl lg:text-[42px]">
            From manual to manageable.
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-7 text-[#64736c]">
            See how NidhiPay transforms everyday finance
            management into a simpler experience.
          </p>
        </div>

        {/* Before & After Cards */}
        <div className="relative grid grid-cols-1 items-stretch gap-6 overflow-visible md:grid-cols-2 md:gap-7">

          {/* BEFORE CARD */}
          <div
            className={`relative z-20 flex flex-col rounded-[26px] border border-[#f0efed] bg-white p-7 shadow-[0_12px_30px_rgba(0,0,0,0.07)] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-9 ${
              isVisible
                ? "translate-x-0 translate-y-0 opacity-100"
                : "-translate-x-12 translate-y-5 opacity-0"
            }`}
          >
            {/* Card Heading */}
            <div className="mb-7 flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#fff0f0] text-[#df646c]">
                <Clock size={24} />
              </div>

              <div>
                <span className="text-[11px] font-bold tracking-[2px] text-[#c66b70]">
                  BEFORE
                </span>
                <h3 className="text-xl font-extrabold text-[#173f30]">
                  Without NidhiPay
                </h3>
              </div>
            </div>

            {/* Problem List */}
            <div className="flex flex-col gap-5">
              {problems.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.text}
                    style={{
                      transitionDelay: isVisible
                        ? `${index * 100 + 300}ms`
                        : "0ms",
                    }}
                    className={`flex items-center gap-3 transition-all duration-500 ${
                      isVisible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-3 opacity-0"
                    }`}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#fff0f0]">
                      <X size={16} className="text-[#dc6570]" />
                    </span>

                    <span className="text-[14px] leading-6 text-[#58675f] sm:text-[15px]">
                      {item.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* AFTER CARD - EMERGES FROM BEHIND BEFORE */}
          <div
            className={`relative z-10 flex flex-col rounded-[26px] bg-[#073f2d] p-7 shadow-[0_18px_40px_rgba(7,63,45,0.20)] transition-all duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-9 ${
              isVisible
                ? "translate-x-0 translate-y-0 scale-100 opacity-100"
                : "translate-x-[-65%] -translate-y-3 scale-[0.96] opacity-0 md:translate-y-0"
            }`}
          >
            {/* Card Heading */}
            <div className="mb-7 flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#ffffff16] text-[#8ce0b5]">
                <Check size={25} strokeWidth={2.5} />
              </div>

              <div>
                <span className="text-[11px] font-bold tracking-[2px] text-[#8ce0b5]">
                  AFTER
                </span>
                <h3 className="text-xl font-extrabold text-white">
                  With NidhiPay
                </h3>
              </div>
            </div>

            {/* Solution List */}
            <div className="flex flex-col gap-5">
              {solutions.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.text}
                    style={{
                      transitionDelay: isVisible
                        ? `${index * 100 + 650}ms`
                        : "0ms",
                    }}
                    className={`flex items-center gap-3 transition-all duration-500 ${
                      isVisible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-3 opacity-0"
                    }`}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#ffffff16] text-[#8ce0b5]">
                      <Check size={17} strokeWidth={2.5} />
                    </span>

                    <span className="text-[14px] leading-6 text-white/90 sm:text-[15px]">
                      {item.text}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Small Bottom Accent */}
            <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-[#8ce0b5]">
              Smarter finance management
              <ArrowRight size={17} />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
