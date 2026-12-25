
import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";

const features = [
  "Admins manage loans, ledger and settings",
  "Collection agents work with their own access",
  "Role-based access control for every user",
  "Web and mobile in Tamil or English",
];

export default function AboutSection() {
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
      id="about"
      className="w-full bg-white px-5 py-14 sm:px-8 lg:px-10 lg:py-20"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-stretch gap-5 lg:grid-cols-[1.2fr_0.9fr]">

        {/* LEFT - ABOUT CARD */}
        <div
          className={`flex flex-col justify-center rounded-[26px] bg-[#064b36] px-7 py-9 text-white shadow-[0_14px_30px_rgba(6,75,54,0.12)] transition-all duration-700 sm:px-10 sm:py-11 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <h2 className="text-3xl font-bold tracking-tight text-[#ffffff] sm:text-4xl">
            What Is{" "}
            <span className="text-[#C65A19]">NidhiPay?</span>
          </h2>

          <p className="mt-6 text-sm leading-7 text-white/85 sm:text-base sm:leading-[1.8]">
            NidhiPay is a web and mobile application for finance
            companies of every size. From adding a customer and
            creating a loan to collecting EMIs, tracking the ledger
            and reporting, it covers the day-to-day work of your
            lending business. It is built for vehicle financing,
            with every vehicle tracked as an asset against its loan.
          </p>
        </div>

        {/* RIGHT - FEATURES CARD */}
        <div
          className={`flex flex-col justify-center gap-6 rounded-[26px] border border-[#f0f2ef] bg-white px-7 py-9 shadow-[0_14px_30px_rgba(25,65,48,0.09)] transition-all duration-700 delay-200 sm:px-9 sm:py-11 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          {features.map((feature, index) => (
            <div
              key={feature}
              style={{
                transitionDelay: `${350 + index * 120}ms`,
              }}
              className={`flex items-center gap-4 transition-all duration-500 ${
                visible
                  ? "translate-x-0 opacity-100"
                  : "translate-x-5 opacity-0"
              }`}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e5f4eb] text-[#08734d]">
                <Check size={19} strokeWidth={2.8} />
              </div>

              <p className="text-[13px] leading-6 text-[#164c39] sm:text-[15px]">
                {feature}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
