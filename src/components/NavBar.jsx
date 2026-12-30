import { useState, useRef, useEffect, useCallback } from "react";
import { MessageCircle, Menu, X } from "lucide-react";
import Logo from "../assets/Logo.png";

const navLinks = [
  { name: "Product Tour", href: "#product-tour" },
  { name: "Features", href: "#features" },
  { name: "Walkthrough", href: "#walkthrough" },
  { name: "How It Works", href: "#how-it-works" },
  { name: "Pricing", href: "#pricing" },
];

const Navbar = ({ onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState(null);
  const [spotlightRect, setSpotlightRect] = useState({ left: 0, width: 0 });

  const navRef = useRef(null);
  const linkRefs = useRef({});

  const whatsappLink = "https://wa.me/917373114666";

  const updateSpotlightPosition = useCallback((linkName) => {
    if (!linkName) return;
    const linkEl = linkRefs.current[linkName];
    const navEl = navRef.current;
    if (!linkEl || !navEl) return;

    const navBox = navEl.getBoundingClientRect();
    const linkBox = linkEl.getBoundingClientRect();
    const beamSpread = 22;

    setSpotlightRect({
      left: linkBox.left - navBox.left - beamSpread,
      width: linkBox.width + beamSpread * 2,
    });
  }, []);

  useEffect(() => {
    updateSpotlightPosition(activeLink);

    const handleResize = () => updateSpotlightPosition(activeLink);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeLink, updateSpotlightPosition]);

  const handleLinkClick = (e, link) => {
    e.preventDefault();
    setActiveLink(link.name);
    updateSpotlightPosition(link.name);

    if (onNavigate && window.location.pathname !== "/") {
      onNavigate("/", link.href);
      return;
    }

    const target = document.querySelector(link.href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-[100] w-full bg-transparent px-4 pt-5 sm:px-6">
      <nav
        ref={navRef}
        className="relative mx-auto flex max-w-[1120px] items-center justify-between rounded-full border border-[#064E38]/[0.08] bg-[#f5faf7]/85 px-5 py-2.5 shadow-[0_2px_6px_rgba(6,78,56,0.04),0_10px_28px_-4px_rgba(6,78,56,0.08),0_20px_40px_-12px_rgba(0,0,0,0.05)] backdrop-blur-md sm:px-7"
      >
        {/* Clipped Spotlight Layer inside Navbar Pill */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden rounded-full lg:block"
        >
          <div
            style={{
              left: `${spotlightRect.left}px`,
              width: `${spotlightRect.width}px`,
            }}
            className={`absolute inset-y-0 transition-[left,width,opacity] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              activeLink ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* Top Light Emitter */}
            <div className="mx-auto h-[3px] w-10 rounded-b-full bg-[#FF8C32] shadow-[0_2px_10px_rgba(255,140,50,0.45),0_0_6px_rgba(255,255,255,0.9)]" />

            {/* Conical Diffused Spotlight Beam */}
            <div
              style={{
                clipPath: "polygon(34% 0%, 66% 0%, 100% 100%, 0% 100%)",
                background:
                  "linear-gradient(180deg, rgba(255,140,50,0.22) 0%, rgba(255,180,92,0.12) 55%, rgba(255,255,255,0) 100%)",
              }}
              className="absolute inset-x-0 top-[2px] bottom-0"
            />

            {/* Soft Pale Orange-White Ambient Glow Behind Active Text */}
            <div
              style={{
                background:
                  "radial-gradient(ellipse at 50% 55%, rgba(255,255,255,0.85) 0%, rgba(255,180,92,0.28) 52%, transparent 80%)",
              }}
              className="absolute inset-x-2 inset-y-1 blur-[3px]"
            />
          </div>
        </div>

        {/* Logo */}
        <a
          href="/"
          onClick={(e) => {
            setActiveLink(null);
            if (onNavigate && window.location.pathname !== "/") {
              e.preventDefault();
              onNavigate("/");
            }
          }}
          className="relative z-10 flex shrink-0 items-center gap-2"
        >
          <img
            src={Logo}
            alt="NidhiPay Logo"
            className="h-10 w-10 object-contain"
          />

          <span className="text-xl font-extrabold tracking-tight text-[#123d2c] sm:text-2xl">
            Nidhi<span className="text-[#d66a22]">Pay</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="relative z-10 hidden items-center gap-6 lg:flex xl:gap-8">
          {navLinks.map((link) => {
            const isActive = activeLink === link.name;

            return (
              <a
                key={link.name}
                ref={(el) => {
                  linkRefs.current[link.name] = el;
                }}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link)}
                className={`whitespace-nowrap text-[15px] transition-all duration-300 motion-reduce:transition-none ${
                  isActive
                    ? "font-semibold text-[#064E38] drop-shadow-[0_0_8px_rgba(255,255,255,0.9)]"
                    : "font-medium text-[#176447] hover:text-[#e87524]"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        {/* Desktop WhatsApp Button */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 hidden items-center gap-2 rounded-full border border-[#e76d13] bg-[#ff922e] px-4 py-2 text-[15px] font-semibold text-[#252015] shadow-[0_3px_0_#d66a16] transition hover:-translate-y-0.5 hover:bg-[#ff831b] lg:flex"
        >
          <MessageCircle size={17} />
          Contact
        </a>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#edf5ef] text-[#176447] lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="absolute left-0 right-0 top-[calc(100%+12px)] z-50 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl lg:hidden">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = activeLink === link.name;

                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      handleLinkClick(e, link);
                      setMenuOpen(false);
                    }}
                    className={`rounded-lg px-4 py-3 text-sm transition-all duration-300 motion-reduce:transition-none ${
                      isActive
                        ? "border-l-[3px] border-[#FF8C32] bg-gradient-to-r from-[#FFEAD5]/80 via-[#FFF5EB] to-transparent font-semibold text-[#064E38]"
                        : "font-medium text-[#176447] hover:bg-[#f1f7f3]"
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}

              {/* Mobile WhatsApp Button */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#ff922e] px-4 py-3 font-semibold text-[#252015] transition hover:bg-[#ff831b]"
              >
                <MessageCircle size={17} />
                Contact on WhatsApp
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
