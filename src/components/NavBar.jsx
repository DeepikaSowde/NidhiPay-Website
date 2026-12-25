
import { useState } from "react";
import { Globe, Menu, X } from "lucide-react";
import Logo from '../assets/Logo.png'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Product Tour", href: "#product-tour" },
    { name: "Features", href: "#features" },
    { name: "Walkthrough", href: "#walkthrough" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Pricing", href: "#pricing" },
  ];

  return (
    <header className="w-full bg-white px-4 pt-5 sm:px-6">
      <nav className="relative mx-auto flex max-w-[1120px] items-center justify-between rounded-full bg-white px-5 py-2.5 shadow-[0_8px_25px_rgba(0,0,0,0.07)] sm:px-7">

        {/* Logo */}
        <a href="/" className="flex shrink-0 items-center gap-2">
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
        <div className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="whitespace-nowrap text-[15px] font-semibold text-[#176447] transition-colors hover:text-[#e87524]"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Language Button */}
        <button className="hidden items-center gap-2 rounded-full border border-[#e76d13] bg-[#ff922e] px-4 py-2 text-[15px] font-bold text-[#252015] shadow-[0_3px_0_#d66a16] transition hover:bg-[#ff831b] lg:flex">
          <Globe size={17} />
          தமிழ்
        </button>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#edf5ef] text-[#176447] lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="absolute left-0 right-0 top-[calc(100%+12px)] z-50 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl lg:hidden">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-4 py-3 text-sm font-semibold text-[#176447] hover:bg-[#f1f7f3]"
                >
                  {link.name}
                </a>
              ))}

              <button className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#ff922e] px-4 py-3 font-bold text-[#252015]">
                <Globe size={17} />
                தமிழ்
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
