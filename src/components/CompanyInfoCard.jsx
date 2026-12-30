import yazhseyLogo from "../assets/YazhSeyLogo.png";

const companyRows = [
  {
    label: "Business Structure",
    value: "Sole Proprietorship (Micro Enterprise)",
  },
  {
    label: "Udyam Registration",
    value: "UDYAM-TN-06-0116309",
  },
  {
    label: "GSTIN",
    value: "33CGSPK6933J1ZV",
  },
  {
    label: "Registered Address",
    value: "Dindigul, Tamil Nadu – 624706, India",
  },
  {
    label: "Email",
    value: "kavivarthini@yazhsey.in",
    href: "mailto:kavivarthini@yazhsey.in",
  },
  {
    label: "Phone",
    value: "+91 73731 14666",
    href: "tel:+917373114666",
  },
];

export default function CompanyInfoCard({ note }) {
  return (
    <div className="mt-4 rounded-2xl border border-[#DCEEE4] bg-white p-5 shadow-[0_6px_20px_-10px_rgba(6,78,56,0.08)] sm:p-6">
      {/* Company Logo & Heading Row */}
      <div className="flex items-center gap-3.5 border-b border-[#EEF2F0] pb-4">
        <img
          src={yazhseyLogo}
          alt="YazhSey Technologies logo"
          className="h-10 w-auto shrink-0 object-contain sm:h-11"
          draggable="false"
        />
        <h3 className="text-[16px] font-bold tracking-tight text-[#064E38] sm:text-[18px]">
          YAZHSEY TECHNOLOGIES
        </h3>
      </div>

      {/* Column Header (Desktop & Tablet) */}
      <div className="mt-4 hidden grid-cols-[200px_1fr] items-center gap-6 px-3.5 pb-2 text-[11px] font-bold uppercase tracking-[1.4px] text-[#52645e] sm:grid">
        <span>Information</span>
        <span>Details</span>
      </div>

      {/* Responsive Information Rows: Vertical on Mobile, 2-Column Table on Tablet/Desktop */}
      <div className="mt-4 space-y-2.5 sm:mt-0 sm:space-y-2">
        {companyRows.map((row) => (
          <div
            key={row.label}
            className="flex flex-col gap-1 rounded-xl border border-[#EDF1EF] bg-[#F8FAF9] px-3.5 py-3 text-[13.5px] leading-relaxed transition-colors duration-150 hover:border-[#D9E5DF] hover:bg-[#F4F7F5] sm:grid sm:grid-cols-[200px_1fr] sm:items-center sm:gap-6 sm:py-2.5 sm:text-[14px]"
          >
            <span className="text-[12.5px] font-bold uppercase tracking-[0.5px] text-[#064E38] sm:text-[14px] sm:font-semibold sm:normal-case sm:tracking-normal">
              {row.label}
            </span>
            <div className="min-w-0 break-words font-medium text-[#354C43]">
              {row.href ? (
                <a
                  href={row.href}
                  className="font-semibold text-[#075B43] underline decoration-[#F28C28]/60 underline-offset-2 transition-colors hover:text-[#C65A19]"
                >
                  {row.value}
                </a>
              ) : (
                <span>{row.value}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {note && (
        <p className="mt-4 text-[12.5px] italic text-[#6B7C74]">{note}</p>
      )}
    </div>
  );
}
