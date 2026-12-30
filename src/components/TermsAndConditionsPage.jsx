import LegalPageLayout from "./LegalPageLayout";
import CompanyInfoCard from "./CompanyInfoCard";
import tcIcon from "../assets/T&C.png";

const sections = [
  { id: "tc-overview", label: "1. Overview & Software Scope" },
  { id: "tc-registration", label: "2. Account Registration & Staff Access" },
  { id: "tc-subscription", label: "3. Subscription, Pricing & Renewal" },
  { id: "tc-acceptable-use", label: "4. Acceptable Use & Prohibited Activities" },
  { id: "tc-suspension", label: "5. Suspension & Termination" },
  { id: "tc-availability", label: "6. Service Availability & Support" },
  { id: "tc-liability", label: "7. Limitations of Liability" },
  { id: "tc-governing-law", label: "8. Governing Law & Jurisdiction" },
  { id: "tc-changes", label: "9. Changes to Terms & Contact" },
];

const numBadgeClass =
  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#075B43] text-[14px] font-bold text-white";
const headingClass = "text-[20px] font-bold leading-snug text-[#C65A19]";
const highlightPill =
  "rounded bg-[#EAF8F2] px-1.5 py-0.5 font-semibold text-[#064E38]";

export default function TermsAndConditionsPage({ onNavigate }) {
  return (
    <LegalPageLayout
      eyebrow="LEGAL AGREEMENT"
      title="Terms &"
      highlight="Conditions"
      headingImage={tcIcon}
      headingImageAlt="Terms and Conditions icon"
      lastUpdated="December 29, 2026"
      sections={sections}
      otherPageLabel="Policies"
      otherPagePath="/policies"
      onNavigate={onNavigate}
    >
      <section id="tc-overview" className="scroll-mt-28">
        <div className="flex items-center gap-3">
          <span className={numBadgeClass}>1</span>
          <h2 className={headingClass}>Overview &amp; Software Scope</h2>
        </div>
        <p className="mt-3.5 text-[15.5px] leading-[1.82] text-[#3E5048]">
          NidhiPay is a subscription-based Software-as-a-Service (SaaS) platform
          available on <span className={highlightPill}>Web and Android</span> in{" "}
          <span className={highlightPill}>Tamil and English</span>, designed for
          Auto Finance, General Finance, and other finance businesses.
        </p>
        <p className="mt-3.5 text-[15.5px] leading-[1.82] text-[#3E5048]">
          <strong className="text-[#064E38]">
            Software vs. Lending Activities:
          </strong>{" "}
          YAZHSEY TECHNOLOGIES provides NidhiPay strictly as a business
          management software tool. YAZHSEY TECHNOLOGIES is not a bank, NBFC, or
          lending institution, and does not participate in, underwrite, approve,
          fund, or collect any loans. All lending decisions, interest terms,
          regulatory registrations, customer KYC verification, and collection
          practices remain solely the responsibility of the subscribing finance
          company.
        </p>
      </section>

      <hr className="border-[#EAF2ED]" />

      <section id="tc-registration" className="scroll-mt-28">
        <div className="flex items-center gap-3">
          <span className={numBadgeClass}>2</span>
          <h2 className={headingClass}>
            Account Registration, User Responsibilities &amp; Staff Access
          </h2>
        </div>
        <ul className="mt-3.5 list-disc space-y-2.5 pl-5 text-[15.5px] leading-[1.8] text-[#3E5048]">
          <li>
            <strong className="text-[#064E38]">Accurate Registration:</strong>{" "}
            Subscribing businesses must provide accurate and up-to-date business
            and contact details during onboarding and maintain current
            registered email records.
          </li>
          <li>
            <strong className="text-[#064E38]">Authorized Staff Access:</strong>{" "}
            Account administrators may provision role-based access for
            authorized staff and collection agents. You are responsible for all
            actions performed under your organization&apos;s user accounts.
          </li>
          <li>
            <strong className="text-[#064E38]">
              Credential Confidentiality:
            </strong>{" "}
            Users must keep login credentials confidential and promptly notify
            YAZHSEY TECHNOLOGIES at{" "}
            <a
              href="mailto:kavivarthini@yazhsey.in"
              className="font-semibold text-[#075B43] underline"
            >
              kavivarthini@yazhsey.in
            </a>{" "}
            if unauthorized access is suspected.
          </li>
        </ul>
      </section>

      <hr className="border-[#EAF2ED]" />

      <section id="tc-subscription" className="scroll-mt-28">
        <div className="flex items-center gap-3">
          <span className={numBadgeClass}>3</span>
          <h2 className={headingClass}>
            Subscription Access, Payment &amp; Renewal
          </h2>
        </div>
        <ul className="mt-3.5 list-disc space-y-2.5 pl-5 text-[15.5px] leading-[1.8] text-[#3E5048]">
          <li>
            <strong className="text-[#064E38]">Free Demo:</strong> Eligible
            prospective customers may receive a{" "}
            <span className={highlightPill}>30-day free demo</span> period. Upon
            expiry of the 30-day demo, there is{" "}
            <strong className="text-[#064E38]">no grace period</strong> unless a
            paid subscription is activated.
          </li>
          <li>
            <strong className="text-[#064E38]">Annual Subscription:</strong> The
            standard annual subscription fee for NidhiPay is{" "}
            <span className={highlightPill}>₹12,000 per year</span>, exclusive
            of applicable GST. Each paid subscription runs for a duration of{" "}
            <span className={highlightPill}>one (1) year</span> from activation.
          </li>
          <li>
            <strong className="text-[#064E38]">
              Manual Renewal &amp; Grace Period:
            </strong>{" "}
            Subscriptions require manual renewal; NidhiPay does not perform
            automatic recurring billing. Paid subscriptions include a{" "}
            <span className={highlightPill}>10-day grace period</span> after
            expiry, with client-specific extensions where mutually agreed.
          </li>
        </ul>
      </section>

      <hr className="border-[#EAF2ED]" />

      <section id="tc-acceptable-use" className="scroll-mt-28">
        <div className="flex items-center gap-3">
          <span className={numBadgeClass}>4</span>
          <h2 className={headingClass}>
            Acceptable Use &amp; Prohibited Activities
          </h2>
        </div>
        <p className="mt-3.5 text-[15.5px] leading-[1.82] text-[#3E5048]">
          You agree to use NidhiPay only for lawful finance business management.
          You must not:
        </p>
        <ul className="mt-2.5 list-disc space-y-2.5 pl-5 text-[15.5px] leading-[1.8] text-[#3E5048]">
          <li>
            Use the platform for unlawful lending, fraudulent transactions,
            harassment, or any activity violating applicable Indian laws.
          </li>
          <li>
            Attempt to reverse engineer, decompile, probe, or disrupt the
            platform&apos;s infrastructure, APIs, or other tenants&apos; data.
          </li>
          <li>
            Share, resell, or sublicense platform access to unauthorized third
            parties outside your organization.
          </li>
        </ul>
      </section>

      <hr className="border-[#EAF2ED]" />

      <section id="tc-suspension" className="scroll-mt-28">
        <div className="flex items-center gap-3">
          <span className={numBadgeClass}>5</span>
          <h2 className={headingClass}>Suspension &amp; Termination</h2>
        </div>
        <p className="mt-3.5 text-[15.5px] leading-[1.82] text-[#3E5048]">
          YAZHSEY TECHNOLOGIES may suspend or terminate access if an account
          remains unpaid beyond the applicable grace period, violates these
          Terms, or poses a security or legal risk to the service. Customers may
          cancel their subscription at any time; access continues until the end
          of the active paid subscription period, as detailed in our Cancellation
          &amp; Refund Policy.
        </p>
      </section>

      <hr className="border-[#EAF2ED]" />

      <section id="tc-availability" className="scroll-mt-28">
        <div className="flex items-center gap-3">
          <span className={numBadgeClass}>6</span>
          <h2 className={headingClass}>Service Availability &amp; Support</h2>
        </div>
        <p className="mt-3.5 text-[15.5px] leading-[1.82] text-[#3E5048]">
          Active subscribers receive{" "}
          <span className={highlightPill}>24/7 support</span> during their
          active subscription period via our official contact channels. While
          we strive to keep NidhiPay reliable and accessible across Web and
          Android, occasional maintenance, third-party infrastructure updates, or
          network interruptions may occur. YAZHSEY TECHNOLOGIES does not make
          formal uptime SLA percentage guarantees.
        </p>
      </section>

      <hr className="border-[#EAF2ED]" />

      <section id="tc-liability" className="scroll-mt-28">
        <div className="flex items-center gap-3">
          <span className={numBadgeClass}>7</span>
          <h2 className={headingClass}>Limitations of Liability</h2>
        </div>
        <p className="mt-3.5 text-[15.5px] leading-[1.82] text-[#3E5048]">
          To the maximum extent permitted by applicable law, YAZHSEY
          TECHNOLOGIES shall not be liable for indirect, incidental, or
          consequential damages, loss of profits, or business losses arising from
          the subscribing company&apos;s lending decisions, borrower defaults,
          or user data entry errors. Total aggregate liability in connection with
          the software shall not exceed the subscription fees paid by the
          customer for the active one-year subscription term.
        </p>
      </section>

      <hr className="border-[#EAF2ED]" />

      <section id="tc-governing-law" className="scroll-mt-28">
        <div className="flex items-center gap-3">
          <span className={numBadgeClass}>8</span>
          <h2 className={headingClass}>Governing Law &amp; Jurisdiction</h2>
        </div>
        <p className="mt-3.5 text-[15.5px] leading-[1.82] text-[#3E5048]">
          These Terms &amp; Conditions shall be governed by and interpreted in
          accordance with the laws of India. Any disputes arising out of or
          relating to the use of NidhiPay shall be subject to the exclusive
          jurisdiction of the competent courts in Dindigul, Tamil Nadu, India.
        </p>
      </section>

      <hr className="border-[#EAF2ED]" />

      <section id="tc-changes" className="scroll-mt-28">
        <div className="flex items-center gap-3">
          <span className={numBadgeClass}>9</span>
          <h2 className={headingClass}>
            Changes to Terms &amp; Contact Information
          </h2>
        </div>
        <p className="mt-3.5 text-[15.5px] leading-[1.82] text-[#3E5048]">
          We may update these Terms &amp; Conditions from time to time. Updated
          versions will be posted on this page with a revised &ldquo;Last
          Updated&rdquo; date.
        </p>

        <CompanyInfoCard />
      </section>
    </LegalPageLayout>
  );
}
