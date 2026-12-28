import { Play, Calendar } from "lucide-react";
import productImage from "../assets/prd_img.png";

const HeroSection = () => {
  return (
    <section className="w-full bg-white px-5 sm:px-8 lg:px-10">
      <div className="mx-auto grid min-h-[500px] max-w-[1120px] grid-cols-1 items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-12">

        {/* LEFT CONTENT */}
        <div className="max-w-[540px]">
          <h1 className="text-[38px] font-extrabold leading-[1.13] tracking-[-1.5px] text-[#064E38] sm:text-[44px] lg:text-[49px]">
            Run your finance
            <br />
            business without
            <br />
            <span className="text-[#C65A19]">paper and pen</span>
          </h1>

          <p className="mt-5 max-w-[520px] text-[16px] leading-[1.75] text-[#52645e] sm:text-[17px]">
            NidhiPay handles customers, loans, EMI collections,
            vehicles, ledger and reminders in one place, so
            your team spends less time on registers and more
            time growing the business.
          </p>

          <div className="mt-7 flex flex-col gap-4 sm:flex-row">
            <a
              href="#walkthrough"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-[#e87519] bg-gradient-to-b from-[#ff9a35] to-[#f36c0b] px-6 py-3.5 text-[15px] font-semibold text-[#21170e] shadow-[0_4px_0_#d65b08] transition-all duration-200 hover:-translate-y-1"
            >
              <Play size={16} fill="currentColor" />
              Watch Walkthrough
            </a>

            <a
              href="https://wa.me/917373114666"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-full border-2 border-[#f36c0b] bg-white px-6 py-3.5 text-[15px] font-semibold text-[#064E38] shadow-[0_0_16px_rgba(243,108,11,0.28)] transition-all duration-200 hover:-translate-y-1 hover:border-[#e87519] hover:bg-[#fff8f1] hover:shadow-[0_0_24px_rgba(243,108,11,0.45),0_6px_16px_rgba(243,108,11,0.15)]"
            >
              <Calendar size={18} />
              Book a Free Demo
            </a>
          </div>
        </div>

        {/* RIGHT PRODUCT IMAGE */}
        <div className="mx-auto w-full max-w-[490px]">
          <div className="hero-mockup-animate aspect-[1.24/1] w-full overflow-hidden rounded-[28px] bg-white p-3 shadow-[0_12px_30px_rgba(0,0,0,0.09)] sm:p-4">
            <img
              src={productImage}
              alt="NidhiPay product dashboard"
              className="h-full w-full rounded-[21px] object-contain"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;