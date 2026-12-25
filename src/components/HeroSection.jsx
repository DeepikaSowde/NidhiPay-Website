
import { Play, MessageCircle } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="w-full bg-white px-5 sm:px-8 lg:px-10">

      <div className="mx-auto grid min-h-[500px] max-w-[1120px] grid-cols-1 items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-12">

        {/* LEFT CONTENT */}
        <div className="max-w-[540px]">

          <h1 className="text-[38px] font-extrabold leading-[1.13] tracking-[-1.5px] text-[#073f2d] sm:text-[44px] lg:text-[49px]">
            Run your finance
            <br />
            business without
            <br />
            <span className="text-[#b94f12]">
              paper and pen
            </span>
          </h1>

          <p className="mt-5 max-w-[520px] text-[16px] leading-[1.75] text-[#52645e] sm:text-[17px]">
            NidhiPay handles customers, loans, EMI collections,
            vehicles, ledger and reminders in one place, so
            your team spends less time on registers and more
            time growing the business.
          </p>

          {/* BUTTONS */}
          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:gap-4">

            <a
              href="#walkthrough"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-[#e87519] bg-gradient-to-b from-[#ff9a35] to-[#f36c0b] px-6 py-3.5 text-[15px] font-bold text-[#21170e] shadow-[0_4px_0_#d65b08] transition-all duration-200 hover:-translate-y-1"
            >
              <Play size={16} fill="currentColor" />
              Watch Walkthrough
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-[#e87519] bg-gradient-to-b from-[#ff9a35] to-[#f36c0b] px-6 py-3.5 text-[15px] font-bold text-[#21170e] shadow-[0_4px_0_#d65b08] transition-all duration-200 hover:-translate-y-1"
            >
              <MessageCircle size={19} />
              Talk on WhatsApp
            </a>

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="mx-auto w-full max-w-[490px]">

          <div className="aspect-[1.24/1] w-full rounded-[28px] bg-white p-5 shadow-[0_12px_30px_rgba(0,0,0,0.07)] sm:p-6">

            {/* IMAGE PLACEHOLDER */}
            <div className="flex h-full w-full items-center justify-center rounded-[21px] border border-dashed border-[#cbd9d0] bg-white">

              <div className="text-center">
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e8f4eb]">
                  <span className="text-2xl">🖼️</span>
                </div>

                <p className="text-base font-semibold text-[#176447]">
                  Hero Image Placeholder
                </p>

                <p className="mt-1 text-sm text-[#82928a]">
                  Add your product dashboard image here
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default HeroSection;
