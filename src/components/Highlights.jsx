
import { useEffect, useRef, useState } from "react";
import {
  FileText,
  CalendarDays,
  BellRing,
  Zap,
} from "lucide-react";

const highlights = [
  {
    icon: FileText,
    title: "Zero Paper Registers",
  },
  {
    icon: CalendarDays,
    title: "Automatic EMI Tracking",
  },
  {
    icon: BellRing,
    title: "Instant Overdue Alerts",
  },
  {
    icon: Zap,
    title: "Live Balances",
  },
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
          className={`mb-14 text-center transition-all duration-700 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <span className="inline-flex rounded-full bg-[#eaf6ed] px-5 py-2 text-xs tracking-[2px] text-[#176447]">
            HIGHLIGHTS
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#064E38] sm:text-4xl">
            Why{" "}
            <span className="text-[#C65A19]">NidhiPay</span>
          </h2>
        </div>

        {/* Neumorphic Cards */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">

          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                style={{
                  transitionDelay: isVisible
                    ? `${index * 130}ms`
                    : "0ms",
                }}
                className={`group flex min-h-[205px] flex-col items-center justify-center rounded-[26px] bg-[#ffffff] px-5 py-8 text-center
                shadow-[7px_7px_18px_#e9eeeb,-7px_-7px_18px_#ffffff]
                transition-all duration-700 ease-out
                hover:-translate-y-1
                hover:shadow-[10px_10px_22px_#e5ebe7,-10px_-10px_22px_#ffffff]
                ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
                }`}
              >

                {/* Raised Icon */}
                <div className="mb-6 flex h-[62px] w-[62px] items-center justify-center rounded-[19px] bg-[#ffffff] text-[#d96518]
                  shadow-[5px_5px_11px_#e7ece9,-5px_-5px_11px_#ffffff]
                  transition-all duration-300
                  group-hover:bg-[#fff2e7]
                  group-hover:scale-110"
                >
                  <Icon size={28} strokeWidth={1.9} />
                </div>

                {/* Heading */}
                <h3 className="text-[17px] font-bold leading-snug text-[#073f2d] sm:text-lg">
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
