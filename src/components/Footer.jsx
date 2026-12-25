
import {
  Globe,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";

import nidhiLogo from "../assets/Logo.png";
import yazhseyLogo from "../assets/YazhSeyLogo.png";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-12 overflow-hidden rounded-t-[64px] bg-[#064E38] text-white">

      <div className="mx-auto max-w-[1380px] px-6 pb-8 pt-16 sm:px-10 lg:px-14 lg:pt-20">

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* NidhiPay Branding */}
          <div>
            <a href="/" className="mb-5 inline-flex items-center gap-3">
              <img
                src={nidhiLogo}
                alt="NidhiPay Logo"
                className="h-14 w-14 object-contain"
              />

              <span className="text-[27px] font-extrabold tracking-tight text-white">
                Nidhi<span className="text-[#FF9B45]">Pay</span>
              </span>
            </a>

            <p className="max-w-[280px] text-[15px] leading-7 text-white/70">
              Powering smarter finance for lending businesses.
            </p>

            {/* Parent Company Branding */}
            <div className="mt-7 border-t border-white/15 pt-5">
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

          {/* Product */}
          <div>
            <h3 className="mb-7 text-sm font-bold uppercase tracking-[2px]">
              Product
            </h3>

            <ul className="space-y-4 text-[15px] text-white/75">
              {[
                ["Product Tour", "#product-tour"],
                ["Features", "#features"],
                ["Walkthrough", "#walkthrough"],
                ["Pricing", "#pricing"],
              ].map(([label, link]) => (
                <li key={label}>
                  <a
                    href={link}
                    className="transition hover:pl-1 hover:text-[#FFAD62]"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-7 text-sm font-bold uppercase tracking-[2px]">
              Legal
            </h3>

            <ul className="space-y-4 text-[15px] text-white/75">
              {[
                ["Privacy Policy", "/privacy-policy"],
                ["Terms & Conditions", "/terms-and-conditions"],
                ["Refund Policy", "/refund-policy"],
              ].map(([label, link]) => (
                <li key={label}>
                  <a
                    href={link}
                    className="transition hover:pl-1 hover:text-[#FFAD62]"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-7 text-sm font-bold uppercase tracking-[2px]">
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
        <div className="my-12 border-t border-white/15" />

        {/* Copyright */}
        <div className="flex flex-col justify-between gap-4 text-sm text-white/60 md:flex-row md:items-center">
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
