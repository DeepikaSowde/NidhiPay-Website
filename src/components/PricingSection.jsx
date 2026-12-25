import { MessageCircle, Mail, Phone } from "lucide-react";

export default function PricingSection() {
  return (
    <section
  id="pricing"
  className="bg-white px-5 py-12 sm:px-8 sm:py-16"
>
      <div className="mx-auto max-w-5xl rounded-[26px] bg-[#073f2e] px-6 py-10 text-center shadow-[0_12px_28px_rgba(15,48,34,0.12)] sm:px-10 sm:py-12">

        <span className="inline-flex rounded-full bg-[#185b45] px-4 py-1.5 text-[10px] tracking-[1.3px] text-white">
          PRICING
        </span>

        <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#ffffff] sm:text-3xl">
          Pricing that fits{" "}
          <span className="text-[#C65A19]">your business</span>
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-[#d5e3dc] sm:text-base">
          Pricing depends on the size of your business and the modules you need.
          Message us on WhatsApp and our team will share the details for your company.
        </p>

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">

          <a
            href="https://wa.me/917373114666"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#ffb05e] bg-gradient-to-b from-[#ff9b35] to-[#f4770b] px-6 py-3 text-sm font-semibold text-[#252016] shadow-[0_4px_0_#d85c08] transition-all duration-300 hover:-translate-y-0.5"
          >
            <MessageCircle size={18} />
            Chat on WhatsApp
          </a>

          <a
            href="mailto:kavivarthini@yazhsey.in"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#ffb05e] bg-gradient-to-b from-[#ff9b35] to-[#f4770b] px-6 py-3 text-sm font-semibold text-[#252016] shadow-[0_4px_0_#d85c08] transition-all duration-300 hover:-translate-y-0.5"
          >
            <Mail size={18} />
            Send an Email
          </a>

        </div>

        <p className="mt-6 text-xs text-[#c9d9d1]">
          Quick reply during business hours
        </p>

        <div className="mt-3 flex flex-col items-center justify-center gap-2 text-xs text-[#ffad65] sm:flex-row sm:gap-5">

          <a
            href="tel:+917373114666"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Phone size={14} />
            +91 73731 14666
          </a>

          <span className="hidden sm:inline">·</span>

          <a
            href="mailto:kavivarthini@yazhsey.in"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Mail size={14} />
            kavivarthini@yazhsey.in
          </a>

        </div>
      </div>
    </section>
  );
}