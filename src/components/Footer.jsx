
import {
  Globe,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
} from "lucide-react";

import nidhiLogo from "../assets/Logo.png";
import yazhseyLogo from "../assets/YazhSeyLogo.png";

const Footer = ({ onNavigate }) => {
  const year = new Date().getFullYear();

  const handleRouteClick = (e, path) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="relative mt-12 overflow-hidden rounded-t-[36px] bg-[#064E38] text-white sm:rounded-t-[48px] lg:rounded-t-[64px]">
      <div className="mx-auto max-w-[1380px] px-6 pb-24 pt-12 sm:px-10 sm:pb-16 lg:px-14 lg:pb-8 lg:pt-20">

        <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">

          {/* NidhiPay Branding */}
          <div className="sm:col-span-2 sm:flex sm:items-start sm:justify-between sm:gap-8 lg:col-span-1 lg:block">
            <div>
              <a href="/" className="mb-4 inline-flex items-center gap-3 lg:mb-5">
                <img
                  src={nidhiLogo}
                  alt="NidhiPay Logo"
                  className="h-12 w-12 object-contain lg:h-14 lg:w-14"
                />

                <span className="text-[25px] font-extrabold tracking-tight text-white lg:text-[27px]">
                  Nidhi<span className="text-[#FF9B45]">Pay</span>
                </span>
              </a>

              <p className="max-w-[280px] text-[15px] leading-7 text-white/70">
                Powering smarter finance for lending businesses.
              </p>
            </div>

            {/* Parent Company Branding */}
            <div className="mt-6 border-t border-white/15 pt-5 sm:mt-0 sm:border-t-0 sm:pt-0 lg:mt-7 lg:border-t lg:pt-5">
              <p className="mb-3 text-xs uppercase tracking-[1.5px] text-white/50">
                A product by
              </p>

              <a
                href="https://www.yazhsey.in"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3"
              >
                <img
                  src={yazhseyLogo}
                  alt="YazhSey Technologies Logo"
                  className="h-10 w-auto max-w-[65px] object-contain"
                />

                <span className="text-base font-bold text-white">
                  YazhSey Technologies
                </span>
              </a>
            </div>
          </div>

{/* Quick Links & Information (Side-by-Side) */}
<div className="grid grid-cols-2 gap-8">
  {/* Quick Links */}
  <div>
    <h3 className="mb-4 text-sm font-bold uppercase tracking-[2px] lg:mb-7">
      Quick Links
    </h3>

    <ul className="space-y-3.5 text-[15px] text-white/75">
      {[
        ["Product Tour", "#product-tour"],
        ["Features", "#features"],
        ["Walkthrough", "#walkthrough"],
        ["Pricing", "#pricing"],
      ].map(([label, link]) => (
        <li key={label}>
          <a
            href={link}
            onClick={(e) => {
              e.preventDefault();
              if (onNavigate && window.location.pathname !== "/") {
                onNavigate("/", link);
                return;
              }
              const target = document.querySelector(link);
              if (target) {
                target.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="inline-block transition hover:text-[#FFAD62]"
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  </div>

  {/* Information */}
  <div>
    <h3 className="mb-4 text-sm font-bold uppercase tracking-[2px] lg:mb-7">
      Information
    </h3>

    <ul className="space-y-3.5 text-[15px] text-white/75">
      <li>
        <a
          href="/terms-and-conditions"
          onClick={(e) => handleRouteClick(e, "/terms-and-conditions")}
          className="inline-block transition hover:text-[#FFAD62]"
        >
          Terms &amp; Conditions
        </a>
      </li>
      <li>
        <a
          href="/policies"
          onClick={(e) => handleRouteClick(e, "/policies")}
          className="inline-block transition hover:text-[#FFAD62]"
        >
          Privacy Policy
        </a>
      </li>
    </ul>
  </div>
</div>


          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-[2px] lg:mb-7">
              Contact
            </h3>

            <ul className="space-y-5 text-[15px] text-[#FFB36F]">
              <li>
                <a
                  href="https://www.yazhsey.in"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 hover:text-white"
                >
                  <Globe size={19} />
                  www.yazhsey.in
                </a>
              </li>

              <li>
                <a
                  href="mailto:kavivarthini@yazhsey.in"
                  className="flex items-center gap-3 hover:text-white"
                >
                  <Mail size={19} />
                  <span className="break-all">
                    kavivarthini@yazhsey.in
                  </span>
                </a>
              </li>

              <li>
                <a
                  href="tel:+917373114666"
                  className="flex items-center gap-3 hover:text-white"
                >
                  <Phone size={19} />
                  +91 73731 14666
                </a>
              </li>

              <li>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Dindigul%2C+Tamil+Nadu%2C+India"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 hover:text-white"
                >
                  <MapPin size={19} className="mt-1 shrink-0" />
                  Dindigul, Tamil Nadu, India
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Divider */}
        <div className="my-8 border-t border-white/15 lg:my-12" />

        {/* Copyright */}
        <div className="flex flex-col justify-between gap-3 pr-20 text-sm text-white/60 sm:pr-24 md:flex-row md:items-center lg:pr-0">
          <p>
            © {year}{" "}
            <span className="font-semibold text-white">
              YazhSey Technologies
            </span>
            . All rights reserved.
          </p>

          <p>NidhiPay – Smart Finance Management</p>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/917373114666"
        target="_blank"
        rel="noreferrer"
        aria-label="Contact us on WhatsApp"
        className="fixed bottom-7 right-7 z-50 flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-[#FF8C24] text-white shadow-lg transition duration-300 hover:scale-110 hover:bg-[#F47A0B]"
      >
        <MessageCircle size={30} />
      </a>
    </footer>
  );
};

export default Footer;
