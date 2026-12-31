import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  Globe,
  Home,
  Languages,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Monitor,
  MoreHorizontal,
  Send,
  ShieldCheck,
  Smartphone,
  User,
  Users,
} from "lucide-react";
import Footer from "./Footer";
import { submitDemoRequest, wakeLeadServer } from "../leadsApi";

const MANAGEMENT_OPTIONS = [
  { label: "Existing Software", icon: Monitor },
  { label: "Excel / Spreadsheets", icon: FileSpreadsheet },
  { label: "Notebook / Paper Records", icon: BookOpen },
  { label: "Other", icon: MoreHorizontal },
];

const BUSINESS_TYPES = ["Auto Finance", "General Finance", "Other"];

const HEAR_ABOUT_OPTIONS = [
  "Google Search",
  "Social Media",
  "WhatsApp",
  "Referral",
  "Other",
];

const TIME_SLOTS = [
  "10:00 AM - 11:00 AM",
  "11:00 AM - 12:00 PM",
  "12:00 PM - 01:00 PM",
  "02:00 PM - 03:00 PM",
  "03:00 PM - 04:00 PM",
  "04:00 PM - 05:00 PM",
  "05:00 PM - 06:00 PM",
];

const PROMO_HIGHLIGHTS = [
  {
    title: "Customer & Loan Management",
    description: "Manage your customers and loans with ease.",
    icon: Users,
    tone: "green",
  },
  {
    title: "EMI & Collection Tracking",
    description: "Track payments and never miss a due date.",
    icon: Calendar,
    tone: "orange",
  },
  {
    title: "Financial Reports",
    description: "Get detailed reports and business insights.",
    icon: BarChart3,
    tone: "orange",
  },
  {
    title: "Ledger & Role Access",
    description: "Keep ledger balances and user access organized.",
    icon: ShieldCheck,
    tone: "green",
  },
];

const PLATFORM_AVAILABILITY = [
  {
    label: "Mobile App",
    description: "Manage your business anywhere.",
    icon: Smartphone,
    tone: "green",
  },
  {
    label: "Web Portal",
    description: "Access your operations online.",
    icon: Globe,
    tone: "orange",
  },
  {
    label: "Desktop Access",
    description: "Work comfortably from your desktop.",
    icon: Monitor,
    tone: "green",
  },
];

function getTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function BookDemoPage({ onBack }) {
  const pageRef = useRef(null);
  const leftPanelRef = useRef(null);
  const rightPanelRef = useRef(null);
  const promoTextRefs = useRef([]);
  const modalBackdropRef = useRef(null);
  const modalCardRef = useRef(null);
  const successIconRef = useRef(null);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    companyName: "",
    city: "",
    preferredDate: "",
    preferredTime: "",
    currentManagement: "",
    businessType: "",
    hearAbout: "",
    additionalInfo: "",
    consent: false,
    website: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState("");
  const [result, setResult] = useState(null); // { status, email }

  const todayISO = getTodayISO();

  useEffect(() => {
    wakeLeadServer();
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftPanelRef.current,
        { x: -24, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
      );
      gsap.fromTo(
        rightPanelRef.current,
        { x: 24, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, delay: 0.1, ease: "power3.out" }
      );

      const validPromoEls = promoTextRefs.current.filter(Boolean);
      if (validPromoEls.length > 0) {
        gsap.fromTo(
          validPromoEls,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.08,
            delay: 0.2,
            ease: "power2.out",
          }
        );
      }
    }, pageRef);

    return () => ctx.revert();
  }, []);

  // Centered modal entrance + body scroll lock when submitted
  useEffect(() => {
    if (!submitted) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReducedMotion) {
      const ctx = gsap.context(() => {
        if (modalBackdropRef.current) {
          gsap.fromTo(
            modalBackdropRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 0.28, ease: "power2.out" }
          );
        }
        if (modalCardRef.current) {
          gsap.fromTo(
            modalCardRef.current,
            { scale: 0.88, y: 12, opacity: 0 },
            {
              scale: 1,
              y: 0,
              opacity: 1,
              duration: 0.38,
              ease: "power3.out",
            }
          );
        }
        if (successIconRef.current) {
          gsap.fromTo(
            successIconRef.current,
            { scale: 0.45, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.45,
              delay: 0.12,
              ease: "back.out(1.8)",
            }
          );
        }
      }, pageRef);

      return () => {
        document.body.style.overflow = prevOverflow;
        ctx.revert();
      };
    }

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [submitted]);

  const handleFieldChange = (field, value) => {
    if (field === "mobile") {
      value = value.replace(/\D/g, "").slice(0, 10);
    }
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = () => {
    const newErrors = {};

    const trimmedName = formData.fullName.trim();
    if (!trimmedName) {
      newErrors.fullName = "Full name is required.";
    } else if (!/^[A-Za-z.\s'-]{2,}$/.test(trimmedName)) {
      newErrors.fullName = "Please enter a valid full name.";
    }

    const trimmedEmail = formData.email.trim();
    if (!trimmedEmail) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.mobile) {
      newErrors.mobile = "Mobile number is required.";
    } else if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      newErrors.mobile = "Enter a valid 10-digit Indian mobile number.";
    }

    if (!formData.companyName.trim()) {
      newErrors.companyName = "Company / Business name is required.";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required.";
    }

    if (!formData.preferredDate) {
      newErrors.preferredDate = "Please select a preferred date.";
    } else if (formData.preferredDate < todayISO) {
      newErrors.preferredDate = "Preferred date cannot be in the past.";
    }

    if (!formData.preferredTime) {
      newErrors.preferredTime = "Please choose a preferred time slot.";
    }

    if (!formData.currentManagement) {
      newErrors.currentManagement =
        "Please select how you currently manage finance operations.";
    }

    if (!formData.hearAbout) {
      newErrors.hearAbout = "Please select how you heard about NidhiPay.";
    }

    if (!formData.consent) {
      newErrors.consent = "Please agree so our team can contact you.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitted || sending) return;
    if (!validate()) return;

    setSending(true);
    setServerError("");
    try {
      setResult(await submitDemoRequest(formData));
      setSubmitted(true);
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSending(false);
    }
  };

  const inputBaseClass = (hasError) =>
    `h-11 w-full rounded-xl border bg-white text-[14px] text-[#064E38] placeholder-[#8A9B93] outline-none transition-all duration-200 ${
      hasError
        ? "border-[#DC2626] focus:border-[#DC2626] focus:ring-2 focus:ring-[#DC2626]/15"
        : "border-[#D5E6DD] focus:border-[#087653] focus:ring-2 focus:ring-[#087653]/15"
    }`;

  return (
    <div ref={pageRef} className="min-h-screen w-full bg-[#F4FAF7]">
      <div className="px-3 pb-4 pt-4 sm:px-5 sm:pt-6 lg:px-8 lg:pt-8">
        {/* Full-Width Split-Screen Container */}
        <div className="mx-auto grid w-full max-w-[1360px] grid-cols-1 overflow-hidden rounded-[26px] border border-[#DCEEE4] bg-white shadow-[0_24px_60px_-16px_rgba(6,78,56,0.16)] lg:grid-cols-[0.92fr_1.18fr]">
          {/* LEFT SIDE: Warm Cream Off-White Promotional Panel */}
          <aside
            ref={leftPanelRef}
            className="relative flex flex-col justify-between overflow-hidden border-b border-[#EAE0D0] bg-gradient-to-br from-[#FFF9F0] via-[#F8F3E9] to-[#FFFFFF] p-6 text-[#064E38] sm:p-8 lg:border-b-0 lg:border-r lg:p-9"
          >
            {/* Subtle Ambient Cream, Mint & Orange Highlights */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#F28C28]/[0.10] blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-16 h-60 w-60 rounded-full bg-[#E8F5EF] blur-2xl"
            />
            <svg
              viewBox="0 0 420 120"
              className="pointer-events-none absolute right-0 top-12 h-28 w-72 opacity-40"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M110,8 C210,54 310,12 420,66"
                stroke="#F28C28"
                strokeOpacity="0.28"
                strokeWidth="1.5"
              />
              <path
                d="M150,36 C250,78 330,36 420,88"
                stroke="#087653"
                strokeOpacity="0.18"
                strokeWidth="1.2"
              />
            </svg>

            {/* Top Header & Feature Cards */}
            <div className="relative z-10">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onBack}
                  aria-label="Back to Home"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E2D8C7] bg-white text-[#064E38] shadow-xs transition-all duration-200 hover:-translate-x-0.5 hover:border-[#F28C28]/50 hover:bg-[#FFF9F0]"
                >
                  <ArrowLeft size={17} />
                </button>

                <span className="inline-flex items-center gap-2 rounded-full border border-[#EADBC5] bg-white/90 px-3 py-1.5 text-[10px] font-semibold tracking-[1px] text-[#064E38] shadow-xs sm:px-3.5 sm:text-[11px] sm:tracking-[1.4px]">
                  <span className="h-2 w-2 rounded-full bg-[#F28C28]" />
                  PERSONALIZED PRODUCT DEMO
                </span>
              </div>

              <h1
                ref={(el) => {
                  promoTextRefs.current[0] = el;
                }}
                className="mt-5 text-[28px] font-extrabold leading-[1.15] tracking-tight text-[#064E38] sm:text-[34px]"
              >
                Let&apos;s make your finance management{" "}
                <span className="text-[#F28C28]">smarter.</span>
              </h1>

              <p
                ref={(el) => {
                  promoTextRefs.current[1] = el;
                }}
                className="mt-3 max-w-[460px] text-[14px] leading-[1.65] text-[#455950] sm:text-[15px]"
              >
                NidhiPay simplifies loan management, customer records, EMI
                collections, vehicle tracking and financial operations.
              </p>

              {/* Thin Curved Orange-to-Green Decorative Line */}
              <svg
                viewBox="0 0 360 16"
                className="my-4 h-4 w-56"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="demoLeftDivider"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="0"
                  >
                    <stop offset="0%" stopColor="#F28C28" />
                    <stop offset="55%" stopColor="#F5A453" />
                    <stop offset="100%" stopColor="#087653" />
                  </linearGradient>
                </defs>
                <path
                  d="M2,10 C95,2 215,16 356,6"
                  stroke="url(#demoLeftDivider)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>

              {/* Four Improved Feature Cards in 2x2 Grid */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {PROMO_HIGHLIGHTS.map((item, idx) => {
                  const Icon = item.icon;
                  const isGreen = item.tone === "green";

                  return (
                    <div
                      key={item.title}
                      ref={(el) => {
                        promoTextRefs.current[idx + 2] = el;
                      }}
                      className="group flex h-full flex-col justify-between rounded-[18px] border border-[#EDE4D5] bg-white/90 p-4 shadow-[0_6px_16px_rgba(6,78,56,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F28C28]/45 hover:shadow-[0_10px_22px_rgba(242,140,40,0.10)]"
                    >
                      <span
                        className={`mb-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${
                          isGreen
                            ? "bg-[#E8F5EF] text-[#087653]"
                            : "bg-[#FFF2E5] text-[#F28C28]"
                        }`}
                      >
                        <Icon size={19} strokeWidth={2.1} />
                      </span>

                      <div>
                        <h3 className="text-[14.5px] font-bold leading-snug text-[#064E38]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-[12.5px] leading-snug text-[#52645e]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Middle & Bottom Content Filling Empty Space */}
            <div className="relative z-10 mt-5 space-y-3.5">
              {/* Thin Curved Divider */}
              <svg
                viewBox="0 0 360 14"
                className="mx-auto h-3 w-48 opacity-75"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4,8 C105,14 235,2 356,8"
                  stroke="url(#demoLeftDivider)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>

              {/* Platform Availability (3 Compact Items) */}
              <div
                ref={(el) => {
                  promoTextRefs.current[6] = el;
                }}
              >
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[1.4px] text-[#075B43]">
                  Platform Availability
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {PLATFORM_AVAILABILITY.map((platform) => {
                    const Icon = platform.icon;
                    const isOrange = platform.tone === "orange";

                    return (
                      <div
                        key={platform.label}
                        className="rounded-2xl border border-[#EAE0D0] bg-white/85 p-3 shadow-[0_4px_12px_rgba(6,78,56,0.04)] transition-transform duration-200 hover:-translate-y-0.5"
                      >
                        <span
                          className={`inline-flex h-7 w-7 items-center justify-center rounded-lg ${
                            isOrange
                              ? "bg-[#FFF2E5] text-[#F28C28]"
                              : "bg-[#E8F5EF] text-[#087653]"
                          }`}
                        >
                          <Icon size={15} strokeWidth={2.1} />
                        </span>
                        <h4 className="mt-1.5 text-[12.5px] font-bold text-[#064E38]">
                          {platform.label}
                        </h4>
                        <p className="mt-0.5 text-[11px] leading-snug text-[#52645e]">
                          {platform.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Language Support Highlight */}
              <div
                ref={(el) => {
                  promoTextRefs.current[7] = el;
                }}
                className="flex items-center gap-3 rounded-2xl border border-[#F3DEC4] bg-[#FFF8EE] px-4 py-3 shadow-[0_4px_12px_rgba(242,140,40,0.07)]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F28C28]/15 text-[#E06D10]">
                  <Languages size={18} strokeWidth={2.1} />
                </span>
                <div>
                  <h4 className="text-[13.5px] font-bold text-[#064E38]">
                    Your Business, Your Language
                  </h4>
                  <p className="text-[12px] text-[#52645e]">
                    Manage your finances comfortably in Tamil and English.
                  </p>
                </div>
              </div>

              {/* Bottom Highlight Banner */}
              <div
                ref={(el) => {
                  promoTextRefs.current[8] = el;
                }}
                className="flex items-start gap-3 rounded-2xl bg-gradient-to-r from-[#064E38] to-[#08694B] px-4 py-3.5 text-white shadow-[0_10px_22px_-8px_rgba(6,78,56,0.35)]"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-[#FFB36F]">
                  <ShieldCheck size={17} />
                </span>
                <div>
                  <h4 className="text-[13.5px] font-bold leading-snug text-white">
                    One Platform. Complete Financial Control.
                  </h4>
                  <p className="mt-0.5 text-[11.5px] leading-relaxed text-white/80">
                    Simplify operations, track collections and manage your
                    business with confidence.
                  </p>
                </div>
              </div>
            </div>
          </aside>

        {/* RIGHT SIDE: White / Light-Green Form Container */}
        <main
          ref={rightPanelRef}
          className="flex flex-col justify-center bg-gradient-to-b from-white to-[#F7FCF9] p-6 sm:p-8 lg:p-10"
        >
          {/* Form Heading */}
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF2E5] text-[#F28C28]">
              <Calendar size={24} />
            </div>
            <div>
              <h2 className="text-[24px] font-extrabold tracking-tight text-[#064E38] sm:text-[28px]">
                Book Your <span className="text-[#F28C28]">Free Demo</span>
              </h2>
              <p className="mt-1 text-[13.5px] leading-relaxed text-[#52645e] sm:text-[14px]">
                Tell us a little about your business. Our team will connect with
                you and arrange a personalized NidhiPay walkthrough.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            {/* Section 1: Your Details */}
            <div>
              <div className="mb-3 flex items-center gap-2 rounded-lg bg-[#EAF8F2] px-3 py-1.5 text-[12.5px] font-bold text-[#075B43]">
                <User size={14} />
                <span>Your Details</span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-1.5 block text-[12.5px] font-semibold text-[#064E38]"
                  >
                    Full Name <span className="text-[#DC2626]">*</span>
                  </label>
                  <div className="relative">
                    <User
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7C74]"
                    />
                    <input
                      id="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={(e) =>
                        handleFieldChange("fullName", e.target.value)
                      }
                      placeholder="Enter your full name"
                      className={`${inputBaseClass(errors.fullName)} pl-10 pr-3.5`}
                    />
                  </div>
                  {errors.fullName && (
                    <p className="mt-1 text-[11.5px] font-medium text-[#DC2626]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-[12.5px] font-semibold text-[#064E38]"
                  >
                    Email Address <span className="text-[#DC2626]">*</span>
                  </label>
                  <div className="relative">
                    <Mail
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7C74]"
                    />
                    <input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        handleFieldChange("email", e.target.value)
                      }
                      placeholder="Enter your business email"
                      className={`${inputBaseClass(errors.email)} pl-10 pr-3.5`}
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1 text-[11.5px] font-medium text-[#DC2626]">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Mobile Number (+91) */}
                <div>
                  <label
                    htmlFor="mobile"
                    className="mb-1.5 block text-[12.5px] font-semibold text-[#064E38]"
                  >
                    Mobile Number <span className="text-[#DC2626]">*</span>
                  </label>
                  <div
                    className={`flex h-11 overflow-hidden rounded-xl border bg-white transition-all duration-200 ${
                      errors.mobile
                        ? "border-[#DC2626] focus-within:ring-2 focus-within:ring-[#DC2626]/15"
                        : "border-[#D5E6DD] focus-within:border-[#087653] focus-within:ring-2 focus-within:ring-[#087653]/15"
                    }`}
                  >
                    <span className="flex shrink-0 items-center gap-1.5 border-r border-[#E2EFE8] bg-[#F5FAF7] px-3 text-[13px] font-semibold text-[#064E38]">
                      <span aria-hidden="true">🇮🇳</span>
                      <span>+91</span>
                    </span>
                    <input
                      id="mobile"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={formData.mobile}
                      onChange={(e) =>
                        handleFieldChange("mobile", e.target.value)
                      }
                      placeholder="Enter mobile number"
                      className="h-full w-full px-3 text-[14px] text-[#064E38] placeholder-[#8A9B93] outline-none"
                    />
                  </div>
                  {errors.mobile && (
                    <p className="mt-1 text-[11.5px] font-medium text-[#DC2626]">
                      {errors.mobile}
                    </p>
                  )}
                </div>

                {/* Company / Business Name */}
                <div>
                  <label
                    htmlFor="companyName"
                    className="mb-1.5 block text-[12.5px] font-semibold text-[#064E38]"
                  >
                    Company / Business Name{" "}
                    <span className="text-[#DC2626]">*</span>
                  </label>
                  <div className="relative">
                    <Building2
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7C74]"
                    />
                    <input
                      id="companyName"
                      type="text"
                      value={formData.companyName}
                      onChange={(e) =>
                        handleFieldChange("companyName", e.target.value)
                      }
                      placeholder="Enter your company name"
                      className={`${inputBaseClass(errors.companyName)} pl-10 pr-3.5`}
                    />
                  </div>
                  {errors.companyName && (
                    <p className="mt-1 text-[11.5px] font-medium text-[#DC2626]">
                      {errors.companyName}
                    </p>
                  )}
                </div>

                {/* City */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="city"
                    className="mb-1.5 block text-[12.5px] font-semibold text-[#064E38]"
                  >
                    City <span className="text-[#DC2626]">*</span>
                  </label>
                  <div className="relative">
                    <MapPin
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7C74]"
                    />
                    <input
                      id="city"
                      type="text"
                      maxLength={80}
                      value={formData.city}
                      onChange={(e) => handleFieldChange("city", e.target.value)}
                      placeholder="Enter your city"
                      className={`${inputBaseClass(errors.city)} pl-10 pr-3.5`}
                    />
                  </div>
                  {errors.city && (
                    <p className="mt-1 text-[11.5px] font-medium text-[#DC2626]">
                      {errors.city}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Section 2: Demo Schedule */}
            <div>
              <div className="mb-3 flex items-center gap-2 rounded-lg bg-[#EAF8F2] px-3 py-1.5 text-[12.5px] font-bold text-[#075B43]">
                <Calendar size={14} />
                <span>Demo Schedule</span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Preferred Date */}
                <div>
                  <label
                    htmlFor="preferredDate"
                    className="mb-1.5 block text-[12.5px] font-semibold text-[#064E38]"
                  >
                    Preferred Date <span className="text-[#DC2626]">*</span>
                  </label>
                  <div className="relative">
                    <Calendar
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7C74]"
                    />
                    <input
                      id="preferredDate"
                      type="date"
                      min={todayISO}
                      value={formData.preferredDate}
                      onChange={(e) =>
                        handleFieldChange("preferredDate", e.target.value)
                      }
                      className={`${inputBaseClass(errors.preferredDate)} min-w-0 pl-10 pr-3`}
                    />
                  </div>
                  {errors.preferredDate && (
                    <p className="mt-1 text-[11.5px] font-medium text-[#DC2626]">
                      {errors.preferredDate}
                    </p>
                  )}
                </div>

                {/* Preferred Time */}
                <div>
                  <label
                    htmlFor="preferredTime"
                    className="mb-1.5 block text-[12.5px] font-semibold text-[#064E38]"
                  >
                    Preferred Time <span className="text-[#DC2626]">*</span>
                  </label>
                  <div className="relative">
                    <Clock
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7C74]"
                    />
                    <select
                      id="preferredTime"
                      value={formData.preferredTime}
                      onChange={(e) =>
                        handleFieldChange("preferredTime", e.target.value)
                      }
                      className={`${inputBaseClass(errors.preferredTime)} pl-10 pr-3`}
                    >
                      <option value="">Choose a time slot</option>
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.preferredTime && (
                    <p className="mt-1 text-[11.5px] font-medium text-[#DC2626]">
                      {errors.preferredTime}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Section 3: About Your Business */}
            <div>
              <div className="mb-3 flex items-center gap-2 rounded-lg bg-[#EAF8F2] px-3 py-1.5 text-[12.5px] font-bold text-[#075B43]">
                <Briefcase size={14} />
                <span>About Your Business</span>
              </div>

              <div className="space-y-4">
                {/* Current Management Method */}
                <div>
                  <span className="mb-2 block text-[12.5px] font-semibold text-[#064E38]">
                    How do you currently manage your finance operations?{" "}
                    <span className="text-[#DC2626]">*</span>
                  </span>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {MANAGEMENT_OPTIONS.map((option) => {
                      const Icon = option.icon;
                      const isSelected =
                        formData.currentManagement === option.label;

                      return (
                        <button
                          key={option.label}
                          type="button"
                          onClick={() =>
                            handleFieldChange("currentManagement", option.label)
                          }
                          className={`flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border px-2.5 py-3 text-center transition-all duration-200 ${
                            isSelected
                              ? "border-[#087653] bg-[#EAF8F2] text-[#064E38] shadow-xs"
                              : "border-[#D5E6DD] bg-white text-[#52645e] hover:border-[#9AD4B7] hover:bg-[#F7FCF9]"
                          }`}
                        >
                          <Icon
                            size={18}
                            className={
                              isSelected ? "text-[#087653]" : "text-[#6B7C74]"
                            }
                          />
                          <span className="text-[11px] font-semibold leading-tight">
                            {option.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.currentManagement && (
                    <p className="mt-1 text-[11.5px] font-medium text-[#DC2626]">
                      {errors.currentManagement}
                    </p>
                  )}
                </div>

                {/* Business Type (Optional) & How did you hear about NidhiPay */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="businessType"
                      className="mb-1.5 block text-[12.5px] font-semibold text-[#064E38]"
                    >
                      Business Type{" "}
                      <span className="font-normal text-[#6B7C74]">
                        (Optional)
                      </span>
                    </label>
                    <select
                      id="businessType"
                      value={formData.businessType}
                      onChange={(e) =>
                        handleFieldChange("businessType", e.target.value)
                      }
                      className={`${inputBaseClass(false)} px-3.5`}
                    >
                      <option value="">Select business type</option>
                      {BUSINESS_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="hearAbout"
                      className="mb-1.5 block text-[12.5px] font-semibold text-[#064E38]"
                    >
                      How did you hear about NidhiPay?{" "}
                      <span className="text-[#DC2626]">*</span>
                    </label>
                    <select
                      id="hearAbout"
                      value={formData.hearAbout}
                      onChange={(e) =>
                        handleFieldChange("hearAbout", e.target.value)
                      }
                      className={`${inputBaseClass(errors.hearAbout)} px-3.5`}
                    >
                      <option value="">Select an option</option>
                      {HEAR_ABOUT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.hearAbout && (
                      <p className="mt-1 text-[11.5px] font-medium text-[#DC2626]">
                        {errors.hearAbout}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Section 4: Additional Information */}
            <div>
              <label
                htmlFor="additionalInfo"
                className="mb-1.5 flex items-center gap-2 text-[12.5px] font-semibold text-[#064E38]"
              >
                <MessageSquare size={14} className="text-[#087653]" />
                <span>
                  Additional Information{" "}
                  <span className="font-normal text-[#6B7C74]">(Optional)</span>
                </span>
              </label>
              <textarea
                id="additionalInfo"
                maxLength={2000}
                rows={3}
                value={formData.additionalInfo}
                onChange={(e) =>
                  handleFieldChange("additionalInfo", e.target.value)
                }
                placeholder="Tell us about your business requirements or anything you'd like to demonstrate."
                className="w-full rounded-xl border border-[#D5E6DD] bg-white px-3.5 py-2.5 text-[14px] text-[#064E38] placeholder-[#8A9B93] outline-none transition-all duration-200 focus:border-[#087653] focus:ring-2 focus:ring-[#087653]/15"
              />
            </div>

            {/* Hidden from people; bots that fill it are ignored. */}
            <div className="hidden" aria-hidden="true">
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={formData.website}
                onChange={(e) => handleFieldChange("website", e.target.value)}
              />
            </div>

            {/* Consent */}
            <div>
              <label className="flex cursor-pointer items-start gap-2.5 text-[12.5px] leading-relaxed text-[#52645e]">
                <input
                  id="consent"
                  type="checkbox"
                  checked={formData.consent}
                  onChange={(e) =>
                    handleFieldChange("consent", e.target.checked)
                  }
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#087653]"
                />
                <span>
                  I agree to be contacted by YazhSey Technologies about NidhiPay
                  by phone, WhatsApp and email.
                </span>
              </label>
              {errors.consent && (
                <p className="mt-1 text-[11.5px] font-medium text-[#DC2626]">
                  {errors.consent}
                </p>
              )}
            </div>

            {/* Primary CTA */}
            <div>
              {serverError && (
                <p
                  role="alert"
                  className="mb-3 rounded-xl border border-[#F3C2C2] bg-[#FEF3F3] px-3.5 py-2.5 text-[12.5px] font-medium text-[#B42318]"
                >
                  {serverError}
                </p>
              )}
              <button
                type="submit"
                disabled={submitted || sending}
                className={`inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_12px_24px_-6px_rgba(6,78,56,0.45)] transition-all duration-200 ${
                  submitted || sending
                    ? "cursor-default bg-[#087653]/75"
                    : "bg-gradient-to-b from-[#087653] to-[#054D37] hover:-translate-y-0.5 hover:shadow-[0_16px_28px_-6px_rgba(6,78,56,0.55)]"
                }`}
              >
                <Send size={17} />
                <span>
                  {submitted
                    ? "Demo Request Submitted"
                    : sending
                      ? "Sending..."
                      : "Request My Free Demo"}
                </span>
                {!submitted && !sending && <ArrowRight size={17} />}
              </button>

              <p className="mt-2.5 flex items-center justify-center gap-1.5 text-center text-[11.5px] text-[#6B7C74]">
                <Lock size={12} />
                <span>
                  Your information is secure and will only be used to contact
                  you regarding your demo request.
                </span>
              </p>
            </div>
            </form>
          </main>
        </div>
      </div>

      {/* Existing Website Footer */}
      <Footer />

      {/* Centered Success Confirmation Modal */}
      {submitted && (
        <div
          ref={modalBackdropRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-success-heading"
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#042319]/55 p-4 backdrop-blur-sm"
        >
          <div
            ref={modalCardRef}
            className="relative w-full max-w-[440px] rounded-[28px] border border-[#DCEEE4] bg-white p-7 text-center shadow-[0_26px_64px_-12px_rgba(6,78,56,0.34)] sm:p-8"
          >
            {/* Subtle celebratory accents */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-14 top-7 h-2 w-2 rotate-12 rounded-xs bg-[#F58220]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-14 top-9 h-2 w-2 -rotate-12 rounded-full bg-[#10B981]"
            />

            <div
              ref={successIconRef}
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#087653] text-white shadow-[0_10px_24px_-4px_rgba(8,118,83,0.45)]"
            >
              <CheckCircle2 size={34} strokeWidth={2.3} />
            </div>

            <h2
              id="demo-success-heading"
              className="mt-5 text-[20px] font-extrabold tracking-tight text-[#064E38] sm:text-[22px]"
            >
              Your Demo Request Has Been Submitted!
            </h2>

            <p className="mt-2.5 text-[14px] leading-relaxed text-[#52645e]">
              Thank you for choosing NidhiPay. Our team will contact you shortly
              to arrange your personalized walkthrough.
            </p>

            {result?.status === "sent" && (
              <p className="mt-2.5 text-[13px] leading-relaxed text-[#52645e]">
                We also sent a link to{" "}
                <b className="break-all text-[#064E38]">{result.email}</b>. Open
                it to start your free demo login.
              </p>
            )}
            {result?.status === "already_verified" && (
              <p className="mt-2.5 text-[13px] leading-relaxed text-[#52645e]">
                <b className="break-all text-[#064E38]">{result.email}</b>{" "}
                already has a demo login. Please check your earlier email.
              </p>
            )}

            <button
              type="button"
              onClick={onBack}
              className="mt-6 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#075B43] px-7 py-3 text-[14.5px] font-semibold text-white shadow-[0_10px_22px_-6px_rgba(7,91,67,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#064E38]"
            >
              <Home size={16} />
              <span>Go to Home</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
