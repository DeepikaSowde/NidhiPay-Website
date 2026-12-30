import LegalPageLayout from "./LegalPageLayout";
import CompanyInfoCard from "./CompanyInfoCard";
import policyIcon from "../assets/policy_icon.png";

const sections = [
  { id: "policy-privacy", label: "1. Privacy Policy" },
  { id: "policy-subscription", label: "2. Subscription Policy" },
  { id: "policy-cancellation", label: "3. Cancellation & Refund Policy" },
  { id: "policy-company", label: "4. Company & Contact Details" },
];

const numBadgeClass =
  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#075B43] text-[14px] font-bold text-white";
const headingClass = "text-[20px] font-bold leading-snug text-[#C65A19]";
const highlightPill =
  "rounded bg-[#EAF8F2] px-1.5 py-0.5 font-semibold text-[#064E38]";

export default function PoliciesPage({ onNavigate }) {
  return (
    <LegalPageLayout
      eyebrow="NIDHIPAY POLICIES"
      title="Privacy &"
      highlight="Policies"
      headingImage={policyIcon}
      headingImageAlt="Privacy and Policies icon"
      lastUpdated="December 29, 2026"
      sections={sections}
      otherPageLabel="Terms & Conditions"
      otherPagePath="/terms-and-conditions"
      onNavigate={onNavigate}
    >
      {/* SECTION 1: PRIVACY POLICY */}
      <section id="policy-privacy" className="scroll-mt-28">
        <div className="flex items-center gap-3">
          <span className={numBadgeClass}>1</span>
          <h2 className={headingClass}>Privacy Policy</h2>
        </div>
        <p className="mt-3.5 text-[15.5px] leading-[1.82] text-[#3E5048]">
          YAZHSEY TECHNOLOGIES respects the privacy of subscribing finance
          businesses and the business data managed within NidhiPay. NidhiPay is
          provided solely as software; the subscribing finance company remains
          responsible for obtaining appropriate borrower consent for its own
          lending operations.
        </p>

        <h3 className="mt-6 text-[16px] font-bold text-[#064E38]">
          Categories of Data Collected
        </h3>
        <ul className="mt-2.5 list-disc space-y-2 pl-5 text-[15.5px] leading-[1.8] text-[#3E5048]">
          <li>
            <strong className="text-[#064E38]">Contact Details:</strong>{" "}
            Business owner, staff, and borrower names, phone numbers, email
            addresses, and business addresses.
          </li>
          <li>
            <strong className="text-[#064E38]">KYC Information:</strong>{" "}
            Identity and verification documents/details entered by the
            subscribing finance business for its customers.
          </li>
          <li>
            <strong className="text-[#064E38]">
              Loan &amp; Payment Records:
            </strong>{" "}
            Loan principals, EMI schedules, collection entries, ledger entries,
            and balance history.
          </li>
          <li>
            <strong className="text-[#064E38]">Vehicle Information:</strong>{" "}
            Vehicle details tracked as assets against financed loans.
          </li>
        </ul>

        <h3 className="mt-6 text-[16px] font-bold text-[#064E38]">
          Infrastructure &amp; Third-Party Service Providers
        </h3>
        <p className="mt-2 text-[15.5px] leading-[1.8] text-[#3E5048]">
          NidhiPay and its public website utilize the following service
          providers:
        </p>
        <ul className="mt-2.5 list-disc space-y-2 pl-5 text-[15.5px] leading-[1.8] text-[#3E5048]">
          <li>
            <strong className="text-[#064E38]">Vercel:</strong> Web application
            hosting.
          </li>
          <li>
            <strong className="text-[#064E38]">Render:</strong> Backend service
            hosting (provisionally United States – Oregon; region flagged for
            final verification).
          </li>
          <li>
            <strong className="text-[#064E38]">Neon PostgreSQL:</strong>{" "}
            Database hosting located in{" "}
            <span className={highlightPill}>
              Singapore, AWS Asia Pacific (ap-southeast-1)
            </span>
            .
          </li>
          <li>
            <strong className="text-[#064E38]">Cloudflare R2:</strong> Object
            and document storage.
          </li>
          <li>
            <strong className="text-[#064E38]">Brevo:</strong> Transactional
            email delivery.
          </li>
          <li>
            <strong className="text-[#064E38]">Google Play:</strong> Android
            application distribution.
          </li>
          <li>
            <strong className="text-[#064E38]">
              Meta Pixel &amp; Google Ads tag:
            </strong>{" "}
            Configured on the public demo sign-up page for marketing attribution
            and analytics.
          </li>
        </ul>

        <h3 className="mt-6 text-[16px] font-bold text-[#064E38]">
          Data Retention, Export &amp; Deletion
        </h3>
        <ul className="mt-2.5 list-disc space-y-2 pl-5 text-[15.5px] leading-[1.8] text-[#3E5048]">
          <li>
            <strong className="text-[#064E38]">Retention:</strong> Business data
            is retained for <span className={highlightPill}>90 days</span>{" "}
            after subscription expiry.
          </li>
          <li>
            <strong className="text-[#064E38]">Deletion Requests:</strong>{" "}
            Account deletion requests may be submitted through the
            business&apos;s registered email address to{" "}
            <a
              href="mailto:kavivarthini@yazhsey.in"
              className="font-semibold text-[#075B43] underline"
            >
              kavivarthini@yazhsey.in
            </a>{" "}
            and are processed within{" "}
            <span className={highlightPill}>30 days</span>.
          </li>
          <li>
            <strong className="text-[#064E38]">Data Export:</strong> Available
            business records can be provided upon request, targeted within{" "}
            <span className={highlightPill}>15 days</span>. Automated
            self-service full data export is not currently claimed.
          </li>
        </ul>
      </section>

      <hr className="border-[#EAF2ED]" />

      {/* SECTION 2: SUBSCRIPTION POLICY */}
      <section id="policy-subscription" className="scroll-mt-28">
        <div className="flex items-center gap-3">
          <span className={numBadgeClass}>2</span>
          <h2 className={headingClass}>Subscription Policy</h2>
        </div>
        <ul className="mt-3.5 list-disc space-y-2.5 pl-5 text-[15.5px] leading-[1.8] text-[#3E5048]">
          <li>
            <strong className="text-[#064E38]">
              Standard Plan &amp; Pricing:
            </strong>{" "}
            NidhiPay is offered as an annual SaaS subscription at the standard
            price of <span className={highlightPill}>₹12,000 per year</span>,
            exclusive of applicable GST, covering Web and Android access in{" "}
            <span className={highlightPill}>Tamil and English</span>.
          </li>
          <li>
            <strong className="text-[#064E38]">Subscription Duration:</strong>{" "}
            Each paid subscription is valid for{" "}
            <span className={highlightPill}>one (1) year</span> from the date of
            activation.
          </li>
          <li>
            <strong className="text-[#064E38]">30-Day Free Demo:</strong>{" "}
            Prospective businesses may evaluate NidhiPay during a{" "}
            <span className={highlightPill}>30-day free demo</span>. There is{" "}
            <strong className="text-[#064E38]">no grace period</strong> upon
            expiry of the free demo.
          </li>
          <li>
            <strong className="text-[#064E38]">
              Manual Renewal &amp; Grace Period:
            </strong>{" "}
            Renewals are handled manually without automatic recurring charges.
            Paid subscriptions include a{" "}
            <span className={highlightPill}>10-day grace period</span> after
            expiry, with client-specific extensions where mutually agreed.
          </li>
          <li>
            <strong className="text-[#064E38]">Support:</strong> Active
            subscribers receive{" "}
            <span className={highlightPill}>24/7 support</span> throughout their
            active subscription period.
          </li>
        </ul>
      </section>

      <hr className="border-[#EAF2ED]" />

      {/* SECTION 3: CANCELLATION & REFUND POLICY */}
      <section id="policy-cancellation" className="scroll-mt-28">
        <div className="flex items-center gap-3">
          <span className={numBadgeClass}>3</span>
          <h2 className={headingClass}>Cancellation &amp; Refund Policy</h2>
        </div>
        <ul className="mt-3.5 list-disc space-y-2.5 pl-5 text-[15.5px] leading-[1.8] text-[#3E5048]">
          <li>
            <strong className="text-[#064E38]">Cancellation Anytime:</strong>{" "}
            Customers may cancel their NidhiPay subscription at any time by
            contacting our team from their registered email or phone.
          </li>
          <li>
            <strong className="text-[#064E38]">Continued Access:</strong>{" "}
            Following cancellation, software access continues until the end of
            the already paid one-year subscription period. Because renewals are
            manual, there is no automatic renewal.
          </li>
          <li>
            <strong className="text-[#064E38]">Refund Eligibility:</strong> No
            refunds are issued after subscription activation, except in the case
            of verified duplicate or incorrect payments, or failure by YAZHSEY
            TECHNOLOGIES to activate the subscription within{" "}
            <span className={highlightPill}>7 days</span> of payment.
          </li>
        </ul>
      </section>

      <hr className="border-[#EAF2ED]" />

      {/* SECTION 4: COMPANY DETAILS */}
      <section id="policy-company" className="scroll-mt-28">
        <div className="flex items-center gap-3">
          <span className={numBadgeClass}>4</span>
          <h2 className={headingClass}>Company &amp; Contact Information</h2>
        </div>
        <CompanyInfoCard />
      </section>
    </LegalPageLayout>
  );
}
