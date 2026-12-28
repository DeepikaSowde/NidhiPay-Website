import { useEffect, useRef, useState } from "react";
import {
  CalendarClock,
  Wallet,
  RefreshCw,
  BarChart3,
  MonitorSmartphone,
  Languages,
} from "lucide-react";
import "./KeyFeatures.css";

function MidWayClosureIllustration() {
  return (
    <svg
      viewBox="0 0 150 120"
      className="kf-illustration h-auto w-[132px] drop-shadow-[0_10px_18px_rgba(7,91,67,0.12)] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.04] sm:w-[144px]"
      fill="none"
      aria-hidden="true"
    >
      {/* Accent rays */}
      <path d="M127 26L134 20M132 37L141 35M130 48L137 51" stroke="#F28C28" strokeWidth="2.4" strokeLinecap="round" />
      {/* Calendar body */}
      <rect x="22" y="24" width="84" height="72" rx="14" fill="#FFFFFF" stroke="#D9EEE5" strokeWidth="2" />
      <path d="M22 38C22 30.268 28.268 24 36 24H92C99.732 24 106 30.268 106 38V44H22V38Z" fill="#087653" />
      {/* Calendar rings */}
      <rect x="38" y="16" width="6" height="14" rx="3" fill="#075B43" />
      <rect x="61" y="16" width="6" height="14" rx="3" fill="#075B43" />
      <rect x="84" y="16" width="6" height="14" rx="3" fill="#075B43" />
      {/* Calendar grid cells */}
      <rect x="34" y="53" width="11" height="9" rx="2.5" fill="#D9EEE5" />
      <rect x="50" y="53" width="11" height="9" rx="2.5" fill="#D9EEE5" />
      <rect x="66" y="53" width="11" height="9" rx="2.5" fill="#D9EEE5" />
      <rect x="34" y="67" width="11" height="9" rx="2.5" fill="#D9EEE5" />
      <rect x="50" y="67" width="11" height="9" rx="2.5" fill="#EAF8F2" stroke="#087653" strokeWidth="1.5" />
      <rect x="66" y="67" width="11" height="9" rx="2.5" fill="#D9EEE5" />
      <rect x="34" y="81" width="11" height="9" rx="2.5" fill="#D9EEE5" />
      <rect x="50" y="81" width="11" height="9" rx="2.5" fill="#D9EEE5" />
      {/* Clock badge */}
      <circle cx="99" cy="80" r="22" fill="#FFF2E5" stroke="#F28C28" strokeWidth="4" />
      <circle cx="99" cy="80" r="16" fill="#FFFFFF" />
      <path d="M99 71V80L106 83" stroke="#075B43" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ForeclosureIllustration() {
  return (
    <svg
      viewBox="0 0 150 120"
      className="kf-illustration h-auto w-[132px] drop-shadow-[0_10px_18px_rgba(7,91,67,0.12)] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.04] sm:w-[144px]"
      fill="none"
      aria-hidden="true"
    >
      {/* Accent rays */}
      <path d="M126 26L133 20M131 37L140 35M129 48L136 51" stroke="#F28C28" strokeWidth="2.4" strokeLinecap="round" />
      {/* Shield */}
      <path
        d="M66 18L98 30V56C98 76.5 84.5 92.5 66 99C47.5 92.5 34 76.5 34 56V30L66 18Z"
        fill="#087653"
        stroke="#075B43"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M66 24L92 34V56C92 73 81 86.5 66 92.5V24Z"
        fill="#0A8A61"
        opacity="0.45"
      />
      {/* Checkmark on shield */}
      <path d="M55 57L63 65L78 49" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Repayment coins */}
      <ellipse cx="107" cy="92" rx="16" ry="5.5" fill="#E07B19" />
      <rect x="91" y="84" width="32" height="8" fill="#F28C28" />
      <ellipse cx="107" cy="84" rx="16" ry="5.5" fill="#FFA94D" />

      <ellipse cx="107" cy="79" rx="16" ry="5.5" fill="#E07B19" />
      <rect x="91" y="71" width="32" height="8" fill="#F28C28" />
      <ellipse cx="107" cy="71" rx="16" ry="5.5" fill="#FFA94D" />

      <ellipse cx="89" cy="95" rx="14" ry="5" fill="#E07B19" />
      <rect x="75" y="89" width="28" height="6" fill="#F28C28" />
      <ellipse cx="89" cy="89" rx="14" ry="5" fill="#FFB86B" />
    </svg>
  );
}

function ReloanIllustration() {
  return (
    <svg
      viewBox="0 0 150 120"
      className="kf-illustration h-auto w-[132px] drop-shadow-[0_10px_18px_rgba(7,91,67,0.12)] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.04] sm:w-[144px]"
      fill="none"
      aria-hidden="true"
    >
      {/* Accent rays */}
      <path d="M126 26L133 20M131 37L140 35M129 48L136 51" stroke="#F28C28" strokeWidth="2.4" strokeLinecap="round" />
      {/* Document */}
      <rect x="34" y="18" width="68" height="82" rx="12" fill="#FFFFFF" stroke="#D9EEE5" strokeWidth="2" />
      {/* Header badge */}
      <rect x="44" y="29" width="48" height="10" rx="5" fill="#EAF8F2" />
      <rect x="49" y="32.5" width="38" height="3" rx="1.5" fill="#087653" />
      {/* Document lines */}
      <rect x="44" y="48" width="44" height="5" rx="2.5" fill="#D9EEE5" />
      <rect x="44" y="59" width="36" height="5" rx="2.5" fill="#D9EEE5" />
      <rect x="44" y="70" width="28" height="5" rx="2.5" fill="#D9EEE5" />
      {/* Refresh badge */}
      <circle cx="96" cy="84" r="19" fill="#087653" stroke="#FFFFFF" strokeWidth="3" />
      <path
        d="M104 81C102.7 77.5 99.6 75 96 75C91.6 75 88 78.6 88 83M88 87C89.3 90.5 92.4 93 96 93C100.4 93 104 89.4 104 85"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M105 76V81.5H99.5M87 92V86.5H92.5" stroke="#F28C28" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function AutomaticUpdatesIllustration() {
  return (
    <svg
      viewBox="0 0 150 120"
      className="kf-illustration h-auto w-[132px] drop-shadow-[0_10px_18px_rgba(7,91,67,0.12)] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.04] sm:w-[144px]"
      fill="none"
      aria-hidden="true"
    >
      {/* Accent rays */}
      <path d="M128 24L135 18M133 35L142 33M131 46L138 49" stroke="#F28C28" strokeWidth="2.4" strokeLinecap="round" />
      {/* Laptop screen */}
      <rect x="26" y="22" width="94" height="64" rx="10" fill="#075B43" />
      <rect x="32" y="28" width="82" height="52" rx="6" fill="#FFFFFF" />
      {/* Laptop base */}
      <path d="M18 88H128L122 97H24L18 88Z" fill="#CFE3DA" />
      <rect x="61" y="90" width="24" height="3" rx="1.5" fill="#9BBFB0" />
      {/* Bar chart */}
      <rect x="44" y="62" width="11" height="12" rx="2.5" fill="#087653" />
      <rect x="60" y="54" width="11" height="20" rx="2.5" fill="#087653" />
      <rect x="76" y="48" width="11" height="26" rx="2.5" fill="#087653" />
      <rect x="92" y="40" width="11" height="34" rx="2.5" fill="#075B43" />
      {/* Growth arrow */}
      <path d="M44 52L64 42L79 44L99 33" stroke="#F28C28" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M92 32H100V40" stroke="#F28C28" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function WebAndMobileIllustration() {
  return (
    <svg
      viewBox="0 0 150 120"
      className="kf-illustration h-auto w-[132px] drop-shadow-[0_10px_18px_rgba(7,91,67,0.12)] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.04] sm:w-[144px]"
      fill="none"
      aria-hidden="true"
    >
      {/* Desktop/Laptop */}
      <rect x="18" y="24" width="84" height="58" rx="9" fill="#075B43" />
      <rect x="23" y="29" width="74" height="48" rx="5" fill="#FFFFFF" />
      <path d="M12 84H106L101 92H17L12 84Z" fill="#CFE3DA" />
      {/* Mini dashboard bars on desktop */}
      <rect x="33" y="56" width="8" height="12" rx="2" fill="#087653" />
      <rect x="44" y="49" width="8" height="19" rx="2" fill="#087653" />
      <rect x="55" y="44" width="8" height="24" rx="2" fill="#075B43" />
      <path d="M33 47L47 39L61 36" stroke="#F28C28" strokeWidth="2.5" strokeLinecap="round" />
      {/* Smartphone */}
      <rect x="94" y="34" width="38" height="66" rx="8" fill="#064D3C" stroke="#FFFFFF" strokeWidth="2" />
      <rect x="98" y="41" width="30" height="51" rx="4" fill="#FFFFFF" />
      <rect x="108" y="36.5" width="10" height="2" rx="1" fill="#8FB9A8" />
      {/* Mini chart on mobile */}
      <rect x="104" y="69" width="5" height="11" rx="1.5" fill="#087653" />
      <rect x="111" y="63" width="5" height="17" rx="1.5" fill="#087653" />
      <rect x="118" y="57" width="5" height="23" rx="1.5" fill="#075B43" />
      <path d="M104 60L113 53L122 50" stroke="#F28C28" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function TamilAndEnglishIllustration() {
  return (
    <svg
      viewBox="0 0 150 120"
      className="kf-illustration h-auto w-[132px] drop-shadow-[0_10px_18px_rgba(7,91,67,0.12)] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.04] sm:w-[144px]"
      fill="none"
      aria-hidden="true"
    >
      {/* Accent rays */}
      <path d="M127 26L134 20M132 37L141 35M130 48L137 51" stroke="#F28C28" strokeWidth="2.4" strokeLinecap="round" />
      {/* English green speech bubble */}
      <rect x="24" y="24" width="60" height="46" rx="12" fill="#087653" />
      <path d="M36 70L34 80L46 70H36Z" fill="#087653" />
      <text
        x="54"
        y="54"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="22"
        fontWeight="700"
        fontFamily="Manrope, DM Sans, sans-serif"
      >
        Aa
      </text>
      {/* Tamil orange speech bubble */}
      <rect x="66" y="48" width="58" height="46" rx="12" fill="#F28C28" stroke="#FFFFFF" strokeWidth="2.5" />
      <path d="M84 94L80 103L93 94H84Z" fill="#F28C28" />
      <text
        x="95"
        y="78"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="22"
        fontWeight="700"
        fontFamily="DM Sans, sans-serif"
      >
        அ
      </text>
    </svg>
  );
}

const features = [
  {
    title: "Mid-way Closure",
    description:
      "Close a loan part-way through its tenure with the correct balance calculated.",
    icon: CalendarClock,
    variant: "mint",
    illustration: MidWayClosureIllustration,
  },
  {
    title: "Foreclosure",
    description:
      "Handle early full repayment using the rules set in Settings.",
    icon: Wallet,
    variant: "orange",
    illustration: ForeclosureIllustration,
  },
  {
    title: "Reloan",
    description:
      "Issue a new loan to a returning customer with its own configuration.",
    icon: RefreshCw,
    variant: "orange",
    illustration: ReloanIllustration,
  },
  {
    title: "Automatic Updates",
    description:
      "One new loan updates the loan, customer, ledger and dashboards together.",
    icon: BarChart3,
    variant: "mint",
    illustration: AutomaticUpdatesIllustration,
  },
  {
    title: "Web and Mobile",
    description:
      "Use it from the office computer or from a phone in the field.",
    icon: MonitorSmartphone,
    variant: "mint",
    illustration: WebAndMobileIllustration,
  },
  {
    title: "Tamil and English",
    description:
      "Switch the interface between the two languages.",
    icon: Languages,
    variant: "orange",
    illustration: TamilAndEnglishIllustration,
  },
];

export default function KeyFeatures() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="key-features-section px-5 py-20 sm:px-8 lg:px-12 lg:py-24"
      id="features"
    >
      <div className="mx-auto max-w-[1140px]">
        {/* Section Header */}
        <div className="mx-auto max-w-[740px] text-center">
          <div className="flex items-center justify-center gap-4">
            <span
              aria-hidden="true"
              className="hidden h-px w-14 bg-[#D9EEE5] sm:block"
            />
            <span className="inline-flex rounded-full bg-[#EAF8F2] px-5 py-1.5 text-xs font-semibold tracking-[2px] text-[#075B43]">
              KEY FEATURES
            </span>
            <span
              aria-hidden="true"
              className="hidden h-px w-14 bg-[#D9EEE5] sm:block"
            />
          </div>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#064D3C] sm:text-4xl lg:text-[40px] lg:leading-[1.18]">
            Powerful Features for{" "}
            <span className="text-[#C65A19]">Seamless Finance</span>
          </h2>

          <p className="mt-3.5 text-[15px] leading-relaxed text-[#53616A] sm:text-[16px]">
            Everything you need to manage loans and collections with confidence.
          </p>

          {/* Decorative green and orange divider */}
          <div
            aria-hidden="true"
            className="mt-5 flex items-center justify-center gap-2"
          >
            <span className="h-1 w-8 rounded-full bg-[#087653]" />
            <span className="h-1 w-8 rounded-full bg-[#F28C28]" />
          </div>
        </div>

        {/* 2x3 Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const Illustration = feature.illustration;
            const isMint = feature.variant === "mint";

            return (
              <article
                key={feature.title}
                style={{
                  animationDelay: visible ? `${index * 110}ms` : "0ms",
                }}
                className={`kf-card group relative flex flex-col justify-between gap-6 overflow-hidden rounded-[24px] border p-6 transition-all duration-300 ease-out hover:-translate-y-1 sm:flex-row sm:items-center sm:p-7 ${
                  visible ? "kf-card-flip" : "opacity-0"
                } ${
                  isMint
                    ? "border-[#D9EEE5] bg-[#F5FBF8] shadow-[0_4px_12px_rgba(7,91,67,0.04),0_14px_30px_-10px_rgba(7,91,67,0.10)] hover:border-[#BEE2D2] hover:shadow-[0_10px_24px_rgba(7,91,67,0.08),0_20px_38px_-12px_rgba(7,91,67,0.14)]"
                    : "border-[#F6DEC3] bg-[#FFF9F2] shadow-[0_4px_12px_rgba(242,140,40,0.05),0_14px_30px_-10px_rgba(198,90,25,0.09)] hover:border-[#F0CBA1] hover:shadow-[0_10px_24px_rgba(242,140,40,0.09),0_20px_38px_-12px_rgba(198,90,25,0.14)]"
                }`}
              >
                {/* Left Content */}
                <div className="relative z-10 max-w-[290px] flex-1">
                  <div
                    className={`mb-4 flex h-11 w-11 items-center justify-center rounded-full ${
                      isMint
                        ? "bg-[#EAF8F2] text-[#087653]"
                        : "bg-[#FFF2E5] text-[#F28C28]"
                    }`}
                  >
                    <Icon size={21} strokeWidth={2} />
                  </div>

                  <h3 className="text-[19px] font-bold tracking-tight text-[#064D3C] sm:text-[20px]">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-[14px] leading-[1.65] text-[#53616A]">
                    {feature.description}
                  </p>
                </div>

                {/* Right Illustration with Decorative Blob */}
                <div className="relative flex shrink-0 items-center justify-center self-center sm:self-auto">
                  <div
                    aria-hidden="true"
                    className={`absolute h-[126px] w-[142px] rounded-[46%_54%_52%_48%/48%_46%_54%_52%] ${
                      isMint ? "bg-[#EAF8F2]" : "bg-[#FFF2E5]"
                    }`}
                  />
                  <div className="relative z-10">
                    <Illustration />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
