import { useEffect, useRef, useState } from "react";
import {
  FileText,
  CalendarDays,
  BellRing,
  Zap,
} from "lucide-react";

const highlights = [
  { icon: FileText, title: "Zero Paper Registers" },
  { icon: CalendarDays, title: "Automatic EMI Tracking" },
  { icon: BellRing, title: "Instant Overdue Alerts" },
  { icon: Zap, title: "Live Balances" },
];

const Highlights = () => {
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white px-5 py-20 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1120px]">

        {/* Heading */}
        <div
          className={`mb-14 text-center transition-all duration-1000 ease-out ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >
          <span className="inline-flex rounded-full bg-[#eaf6ed] px-5 py-2 text-xs tracking-[2px] text-[#176447]">
            HIGHLIGHTS
          </span>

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
                style={{
                  transitionDelay: isVisible
                    ? `${index * 160}ms`
                    : "0ms",
                }}
                className={`group flex min-h-[205px] flex-col items-center justify-center rounded-[26px] border border-[#e5ebe7] bg-white px-5 py-8 text-center
                  shadow-[8px_8px_20px_rgba(0,0,0,0.16),-5px_-5px_16px_rgba(0,0,0,0.04)]
                  transition-all duration-700 ease-out
                  hover:-translate-y-3
                  hover:shadow-[12px_16px_28px_rgba(0,0,0,0.22),-5px_-5px_16px_rgba(0,0,0,0.04)]
                  ${
                    isVisible
                      ? "translate-y-0 scale-100 opacity-100"
                      : "translate-y-12 scale-95 opacity-0"
                  }`}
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
                    className="transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Heading */}
                <h3 className="text-[17px] font-bold leading-snug text-[#073f2d] sm:text-lg transition-colors duration-300 group-hover:text-[#C65A19]">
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