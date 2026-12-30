import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  ArrowLeft,
  ArrowUp,
  Calendar,
  ArrowRight,
  ChevronRight,
  FileText,
} from "lucide-react";
import Navbar from "./NavBar";
import Footer from "./Footer";

/**
 * Shared premium fintech SaaS legal-document layout reusing NidhiPay's Navbar and Footer.
 */
export default function LegalPageLayout({
  eyebrow,
  title,
  highlight,
  headingImage,
  headingImageAlt,
  lastUpdated,
  sections,
  otherPageLabel,
  otherPagePath,
  onNavigate,
  children,
}) {
  const iconFloatRef = useRef(null);
  const [activeSectionId, setActiveSectionId] = useState(
    sections[0]?.id || ""
  );
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 280);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!iconFloatRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to(iconFloatRef.current, {
        y: -7,
        duration: 2.4,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
    }, iconFloatRef);

    return () => ctx.revert();
  }, [headingImage]);

  const currentActiveId = sections.some((s) => s.id === activeSectionId)
    ? activeSectionId
    : sections[0]?.id || "";

  useEffect(() => {
    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);
        if (visibleEntry?.target?.id) {
          setActiveSectionId(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  const scrollToSection = (id) => {
    setActiveSectionId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F7FCF9]">
      <Navbar onNavigate={onNavigate} />

      <main className="legal-page-font relative flex-1 overflow-x-clip px-4 pb-16 pt-8 sm:px-8 lg:px-12 lg:pt-12">
        {/* Subtle Ambient Background Accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#EAF8F2] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-[#FFF2E5]/80 blur-3xl"
        />

        <div className="relative mx-auto max-w-[1140px]">
          {/* Top Breadcrumb & Cross-Page Switch */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/");
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[#D5E6DD] bg-white px-4 py-2 text-[13.5px] font-semibold text-[#064E38] shadow-xs transition-all duration-200 hover:-translate-x-0.5 hover:border-[#087653]/40 hover:bg-[#EAF8F2]"
            >
              <ArrowLeft size={15} />
              <span>Back to Home</span>
            </a>

            <a
              href={otherPagePath}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(otherPagePath);
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[#F28C28]/45 bg-[#FFF8F1] px-4 py-2 text-[13.5px] font-semibold text-[#C65A19] shadow-xs transition-all duration-200 hover:border-[#F28C28] hover:bg-[#FFF2E5]"
            >
              <span>View {otherPageLabel}</span>
              <ArrowRight size={15} />
            </a>
          </div>

          {/* Document Header */}
          <div className="relative overflow-hidden rounded-[28px] border border-[#DCEEE4] bg-gradient-to-br from-white via-[#F9FDFA] to-[#F1FAF5] p-5 shadow-[0_18px_44px_-14px_rgba(6,78,56,0.12)] min-[375px]:p-7 sm:p-10">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#087653] via-[#F58220] to-[#DC2626]/75"
            />

            <div className="flex items-center justify-between gap-3 min-[375px]:gap-4 sm:gap-8 lg:gap-10">
              <div className="min-w-0 flex-1">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CBE7D8] bg-[#EAF8F2] px-3.5 py-1 text-[10.5px] font-bold tracking-[1.5px] text-[#075B43] sm:px-4 sm:text-[11px] sm:tracking-[1.8px]">
                  <FileText size={13} className="text-[#087653]" />
                  <span>{eyebrow}</span>
                </span>

                <h1 className="mt-4 text-[24px] font-bold tracking-tight text-[#064E38] min-[375px]:text-[28px] sm:text-[40px]">
                  {title} <span className="text-[#C65A19]">{highlight}</span>
                </h1>

                <p className="mt-2 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#52645e] sm:text-[13px]">
                  <Calendar size={14} className="shrink-0 text-[#087653]" />
                  <span>Last Updated: {lastUpdated}</span>
                </p>
              </div>

              {headingImage && (
                <div
                  ref={iconFloatRef}
                  className="shrink-0 select-none sm:pr-2 lg:pr-4"
                >
                  <img
                    src={headingImage}
                    alt={headingImageAlt || `${title} ${highlight}`}
                    className="h-20 w-20 object-contain drop-shadow-[0_14px_26px_rgba(6,78,56,0.16)] min-[375px]:h-24 min-[375px]:w-24 sm:h-36 sm:w-36 md:h-40 md:w-40 lg:h-56 lg:w-56"
                    draggable="false"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Two-Column Content Area: Active Sidebar + Continuous Legal Document */}
          <div className="mt-8 grid grid-cols-1 items-start gap-7 lg:grid-cols-[285px_1fr]">
            {/* Sticky Quick Navigation Sidebar */}
            <aside className="rounded-[24px] border border-[#DCEEE4] bg-white p-5 shadow-[0_12px_30px_-14px_rgba(6,78,56,0.09)] lg:sticky lg:top-28">
              <div className="border-b border-[#EAF2ED] pb-3">
                <h2 className="text-[11.5px] font-bold uppercase tracking-[1.6px] text-[#075B43]">
                  On This Page
                </h2>
              </div>

              <nav aria-label="Section navigation" className="mt-3.5">
                <ul className="space-y-1.5">
                  {sections.map((sec) => {
                    const isActive = currentActiveId === sec.id;

                    return (
                      <li key={sec.id}>
                        <button
                          type="button"
                          onClick={() => scrollToSection(sec.id)}
                          aria-current={isActive ? "location" : undefined}
                          className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-[13.5px] transition-all duration-200 ${
                            isActive
                              ? "border-[#F58220]/35 bg-[#FFF2E5] font-bold text-[#B84C04] shadow-xs"
                              : "border-transparent font-medium text-[#354C43] hover:bg-[#EAF8F2]/80 hover:text-[#064E38]"
                          }`}
                        >
                          <span className="leading-snug">{sec.label}</span>
                          <ChevronRight
                            size={15}
                            className={`shrink-0 transition-transform duration-200 ${
                              isActive
                                ? "translate-x-0.5 text-[#F58220]"
                                : "text-[#9AB3A7]"
                            }`}
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </aside>

            {/* Continuous Single-Layout Legal Document */}
            <article className="space-y-8 rounded-[26px] border border-[#DCEEE4] bg-white p-6 shadow-[0_14px_34px_-12px_rgba(6,78,56,0.08)] sm:p-10">
              {children}
            </article>
          </div>
        </div>
      </main>

      <Footer onNavigate={onNavigate} />

      {/* Scroll-to-Top Floating Button */}
      <button
        type="button"
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-[106px] right-9 z-50 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-[#F58220] text-white shadow-[0_10px_24px_-6px_rgba(245,130,32,0.55)] transition-all duration-300 hover:scale-110 hover:bg-[#E07316] ${
          showScrollTop
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <ArrowUp size={20} strokeWidth={2.4} />
      </button>
    </div>
  );
}
