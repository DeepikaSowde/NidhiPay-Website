import { useEffect, useRef, useState } from "react";
import { MessageCircle, Mail } from "lucide-react";

export default function PricingSection() {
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
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="w-full overflow-x-hidden bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:gap-8">
        {/* LEFT COLUMN – LET'S CONNECT */}
        <div
          className={`relative flex flex-col justify-center overflow-hidden rounded-[28px] bg-gradient-to-br from-[#075B43] via-[#064E38] to-[#053D2C] p-8 text-white shadow-[0_20px_45px_-14px_rgba(7,91,67,0.32)] sm:p-10 lg:p-12 ${
            visible ? "pricing-depth-left" : "opacity-0"
          }`}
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
            className="pointer-events-none absolute bottom-0 right-0 h-40 w-56 opacity-20"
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

          <div className="relative z-10">
            <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[11px] font-semibold tracking-[1.8px] text-[#FFB36F]">
              LET&apos;S CONNECT
            </span>

            <h2 className="mt-5 text-2xl font-bold leading-[1.25] tracking-tight text-white sm:text-3xl lg:text-[34px]">
              Let&apos;s build a better way to manage your{" "}
              <span className="text-[#FF9B45]">finance business.</span>
            </h2>

            <p className="mt-4 max-w-[440px] text-[15px] leading-[1.75] text-white/85 sm:text-[16px]">
              Have questions about NidhiPay? Our team is ready to help you find
              the right solution.
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN – PRICING */}
        <div
          className={`flex flex-col justify-center rounded-[28px] border border-[#D9EEE5] bg-[#F0F8F4] p-8 shadow-[0_18px_40px_-14px_rgba(7,91,67,0.12)] sm:p-10 lg:p-12 ${
            visible ? "pricing-depth-right" : "opacity-0"
          }`}
        >
          <div>
            <span className="inline-flex rounded-full bg-[#E1F3EA] px-4 py-1.5 text-[11px] font-semibold tracking-[1.8px] text-[#075B43]">
              PRICING
            </span>

            <h2 className="mt-5 text-2xl font-bold leading-[1.25] tracking-tight text-[#075B43] sm:text-3xl lg:text-[34px]">
              Pricing that fits{" "}
              <span className="text-[#C65A19]">your business</span>
            </h2>

            <p className="mt-4 text-[15px] leading-[1.75] text-[#4E6058] sm:text-[16px]">
              Pricing depends on the size of your business and the modules you
              need. Message us on WhatsApp and our team will share the details
              for your company.
            </p>

            {/* Two Contact Buttons */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center md:flex-col md:items-stretch xl:flex-row xl:items-center">
              <a
                href="https://wa.me/917373114666"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#087653] px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_8px_20px_-6px_rgba(8,118,83,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#075B43] hover:shadow-[0_12px_24px_-6px_rgba(7,91,67,0.5)] sm:w-auto md:w-full xl:w-auto"
              >
                <MessageCircle size={18} className="shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href="mailto:kavivarthini@yazhsey.in"
                className="inline-flex w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#F28C28]/55 bg-white px-6 py-3.5 text-[15px] font-semibold text-[#075B43] shadow-[0_6px_16px_-6px_rgba(7,91,67,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C65A19] hover:bg-[#FFF8F1] hover:shadow-[0_10px_22px_-6px_rgba(198,90,25,0.18)] sm:w-auto md:w-full xl:w-auto"
              >
                <Mail size={18} className="shrink-0 text-[#C65A19]" />
                <span>Send an Email</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
