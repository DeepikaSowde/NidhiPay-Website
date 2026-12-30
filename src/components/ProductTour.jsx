import { useState, useEffect, useRef } from "react";
import {
  LayoutDashboard,
  Users,
  Landmark,
  Wallet,
  BookOpen,
  BellRing,
  Check,
} from "lucide-react";
import "./ProductTour.css";

// English screenshots
import dashboardEn from "../assets/product tour/english/dashboard.png";
import customerEn from "../assets/product tour/english/customer-page.png";
import loanEn from "../assets/product tour/english/loan-create-form.png";
import collectionEn from "../assets/product tour/english/collection-page.png";
import ledgerEn from "../assets/product tour/english/ledger-page.png";

// Tamil screenshots
import dashboardTa from "../assets/product tour/tamil/dashboard.png";
import customerTa from "../assets/product tour/tamil/customer-page.png";
import loanTa from "../assets/product tour/tamil/loan-create-form.png";
import collectionTa from "../assets/product tour/tamil/collection-page.png";
import ledgerTa from "../assets/product tour/tamil/ledger-page.png";

const modules = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    badgeLabel: "NidhiPay Dashboard",
    slug: "dashboard",
    title: "Live Business Overview",
    description:
      "Monitor your entire lending operation from one central dashboard with real-time balances, active loans, and collection activity.",
    benefits: [
      "Live balances updated automatically across loans and ledger",
      "Instant visibility into daily EMI collections and overdue status",
      "Role-based views for admins and collection agents",
    ],
    images: {
      en: dashboardEn,
      ta: dashboardTa,
    },
    alt: "NidhiPay Dashboard interface",
  },
  {
    id: "customers",
    label: "Customers",
    icon: Users,
    badgeLabel: "NidhiPay Customers",
    slug: "customers",
    title: "Centralized Customer Management",
    description:
      "Add and manage customer profiles in seconds without paper registers, keeping every borrower's history organized in one place.",
    benefits: [
      "Quick customer onboarding through a simple digital form",
      "Linked loan, vehicle, and repayment records per customer",
      "Supports returning customers with easy reloan configuration",
    ],
    images: {
      en: customerEn,
      ta: customerTa,
    },
    alt: "NidhiPay Customer Management interface",
  },
  {
    id: "loans",
    label: "Loans",
    icon: Landmark,
    badgeLabel: "NidhiPay Loans",
    slug: "loans/create",
    title: "Streamlined Loan Creation",
    description:
      "Create new loans with principal, document charges, vehicle, and referral details, automatically updating your entire system.",
    benefits: [
      "Tracks every vehicle as an asset against its loan",
      "Supports mid-way closure, foreclosure, and reloan workflows",
      "Automatically updates customer, ledger, and dashboard records",
    ],
    images: {
      en: loanEn,
      ta: loanTa,
    },
    alt: "NidhiPay Loan Creation Form interface",
  },
  {
    id: "collections",
    label: "Collections",
    icon: Wallet,
    badgeLabel: "NidhiPay Collections",
    slug: "collections",
    title: "Effortless EMI Collections",
    description:
      "Record EMI payments in the office or from the field on mobile, keeping collection agents and admins synchronized.",
    benefits: [
      "Automatic EMI tracking with accurate balance calculation",
      "Works seamlessly on web and mobile in the field",
      "Available in both English and Tamil for your team",
    ],
    images: {
      en: collectionEn,
      ta: collectionTa,
    },
    alt: "NidhiPay Collection Management interface",
  },
  {
    id: "ledger",
    label: "Ledger",
    icon: BookOpen,
    badgeLabel: "NidhiPay Ledger",
    slug: "ledger",
    title: "Automated Financial Ledger",
    description:
      "Eliminate manual ledger entries with automatic financial tracking that updates every time a loan is issued or an EMI is collected.",
    benefits: [
      "Zero paper registers with real-time ledger updates",
      "Accurate tracking of principal, charges, and repayments",
      "Clear financial records ready for daily review and reporting",
    ],
    images: {
      en: ledgerEn,
      ta: ledgerTa,
    },
    alt: "NidhiPay Ledger Management interface",
  },
  {
    id: "reminders",
    label: "Reminders",
    icon: BellRing,
    badgeLabel: "NidhiPay Collections & Reminders",
    slug: "collections#reminders",
    title: "Timely Overdue Alerts & Reminders",
    description:
      "Stay ahead of upcoming and overdue EMIs with instant alerts and reminders so your team never misses a follow-up.",
    benefits: [
      "Instant overdue alerts for pending EMI installments",
      "Helps agents prioritize daily follow-ups and collections",
      "Connected directly to live collection and loan balances",
    ],
    images: {
      en: collectionEn,
      ta: collectionTa,
    },
    alt: "NidhiPay Collections and Reminders tracking interface",
  },
];

export default function ProductTour() {
  const [activeTabId, setActiveTabId] = useState("dashboard");
  const [language, setLanguage] = useState("en");
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const activeModule =
    modules.find((mod) => mod.id === activeTabId) || modules[0];
  const ActiveIcon = activeModule.icon;

  return (
    <section
      ref={sectionRef}
      id="product-tour"
      className="w-full bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-24"
    >
      <div
        className={`mx-auto max-w-[1160px] transition-all duration-700 ease-out motion-reduce:transition-none ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        {/* Section Heading */}
        <div className="mx-auto max-w-[740px] text-center">
          <div className="flex items-center justify-center gap-4">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#D9EEE5] sm:w-14"
            />
            <span className="inline-flex rounded-full bg-[#EAF8F2] px-5 py-1.5 text-xs font-semibold tracking-[2px] text-[#075B43]">
              EXPLORE NIDHIPAY
            </span>
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#D9EEE5] sm:w-14"
            />
          </div>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#064E38] sm:text-4xl lg:text-[40px] lg:leading-[1.18]">
            Everything Your{" "}
            <span className="text-[#C65A19]">Finance Business</span> Needs
          </h2>

          <p className="mt-4 text-[15px] leading-relaxed text-[#52645e] sm:text-[16px]">
            Explore how NidhiPay simplifies your daily finance operations, from
            customer management to collections and financial tracking.
          </p>
        </div>

        {/* Interactive Feature Navigation + Language Switch */}
        <div className="mt-10 flex flex-col items-center gap-4">
          <div
            role="tablist"
            aria-label="NidhiPay product modules"
            className="tour-tabs-scroll flex w-full max-w-full items-center gap-2.5 overflow-x-auto pb-1 sm:w-auto sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0"
          >
            {modules.map((mod) => {
              const Icon = mod.icon;
              const isActive = mod.id === activeTabId;

              return (
                <button
                  key={mod.id}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`tour-panel-${mod.id}`}
                  onClick={() => setActiveTabId(mod.id)}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-[14px] px-4 py-2.5 text-[14px] font-semibold transition-all duration-200 ${
                    isActive
                      ? "border border-[#075B43] bg-[#075B43] text-white shadow-[0_6px_18px_-4px_rgba(7,91,67,0.35)]"
                      : "border border-[#dce9e2] bg-white text-[#075B43] hover:-translate-y-0.5 hover:border-[#b7d4c5] hover:bg-[#f4faf7]"
                  }`}
                >
                  <Icon size={17} strokeWidth={2} />
                  <span>{mod.label}</span>
                </button>
              );
            })}
          </div>

          {/* Subtle Language Toggle */}
          <div className="inline-flex items-center gap-1 rounded-full border border-[#e3ede8] bg-[#f7fbf9] p-1 text-xs">
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`cursor-pointer rounded-full px-3 py-1 font-medium transition-colors ${
                language === "en"
                  ? "bg-[#075B43] text-white"
                  : "text-[#075B43] hover:bg-[#e8f4ee]"
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLanguage("ta")}
              className={`cursor-pointer rounded-full px-3 py-1 font-medium transition-colors ${
                language === "ta"
                  ? "bg-[#075B43] text-white"
                  : "text-[#075B43] hover:bg-[#e8f4ee]"
              }`}
            >
              தமிழ்
            </button>
          </div>
        </div>

        {/* Main Two-Column Product Showcase */}
        <div
          id={`tour-panel-${activeModule.id}`}
          role="tabpanel"
          className="mt-10 grid grid-cols-1 items-center gap-9 lg:mt-12 lg:grid-cols-[1.35fr_0.95fr] lg:gap-12"
        >
          {/* LEFT SIDE: Browser-Window Frame + Screenshot */}
          <div className="relative">
            {/* Subtle Green Ambient Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[32px] bg-[#075B43]/[0.07] blur-2xl"
            />

            {/* Floating Module Label */}
            <div className="relative mb-3 flex items-center justify-between px-1">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d6e7de] bg-[#f5faf7] px-3.5 py-1 text-xs font-semibold text-[#075B43] shadow-xs">
                <span className="h-2 w-2 rounded-full bg-[#C65A19]" />
                {activeModule.badgeLabel}
              </span>
            </div>

            {/* Browser Window Frame */}
            <div className="relative overflow-hidden rounded-[20px] border border-[#dce8e1] bg-white shadow-[0_20px_50px_-12px_rgba(7,91,67,0.14),0_8px_20px_-8px_rgba(0,0,0,0.06)]">
              {/* Browser Top Bar */}
              <div className="flex items-center justify-between gap-2 border-b border-[#eaf1ed] bg-[#f8fbf9] px-3 py-3 sm:px-4">
                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#e2e8e4]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#e2e8e4]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#e2e8e4]" />
                </div>

                <div className="min-w-0 max-w-[190px] truncate rounded-md border border-[#e3ece7] bg-white px-2.5 py-1 text-[11px] font-medium text-[#5c7068] sm:max-w-none sm:px-3">
                  app.nidhipay.in/{activeModule.slug}
                </div>

                <div className="hidden w-8 shrink-0 sm:block" aria-hidden="true" />
              </div>

              {/* Screenshot Container */}
              <div
                key={`${activeModule.id}-${language}`}
                className="tour-image-enter bg-[#f7faf8] p-2 sm:p-3"
              >
                <img
                  src={activeModule.images[language]}
                  alt={activeModule.alt}
                  className="block h-auto w-full rounded-[12px] border border-[#e7efe9] object-contain"
                  draggable="false"
                />
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Feature Details */}
          <div
            key={activeModule.id}
            className="tour-panel-enter flex flex-col justify-center rounded-[24px] border border-[#e7efea] bg-[#fbfdfc] p-7 shadow-[0_12px_32px_-12px_rgba(7,91,67,0.08)] sm:p-9"
          >
            {/* Icon Indicator */}
            <div className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#eaf6ed] text-[#075B43] ring-1 ring-[#075B43]/10">
              <ActiveIcon size={24} strokeWidth={1.9} />
            </div>

            {/* Module Tag */}
            <span className="mt-5 text-xs font-semibold uppercase tracking-[1.6px] text-[#C65A19]">
              {activeModule.label}
            </span>

            {/* Feature Title */}
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#064E38] sm:text-[26px]">
              {activeModule.title}
            </h3>

            {/* Description */}
            <p className="mt-3 text-[15px] leading-[1.7] text-[#52645e]">
              {activeModule.description}
            </p>

            {/* Three Concise Benefits */}
            <ul className="mt-6 space-y-3.5 border-t border-[#e7efea] pt-6">
              {activeModule.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#eaf6ed] text-[#075B43]">
                    <Check size={13} strokeWidth={2.8} />
                  </span>
                  <span className="text-[14px] leading-6 text-[#1e3d32] sm:text-[15px]">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
