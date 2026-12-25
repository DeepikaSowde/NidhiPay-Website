import "./HowItWorks.css";

const steps = [
  {
    number: "1",
    title: "Log in",
    description: "Admin or collection agent signs in with their own role.",
  },
  {
    number: "2",
    title: "Add customer",
    description: "Fill the customer form.",
  },
  {
    number: "3",
    title: "Create loan",
    description:
      "Enter principal, document charges, vehicle and referral details.",
  },
  {
    number: "4",
    title: "Auto-update",
    description:
      "Loan, customer, ledger and dashboards update instantly.",
  },
  {
    number: "5",
    title: "Collect and track",
    description:
      "Record EMIs, watch overdue alerts and send reminders.",
  },
];

export default function HowItWorks() {
  return (
    <section className="how-it-works-section" id="how-it-works">
      <div className="how-heading">
        <span className="section-eyebrow">HOW IT WORKS</span>

        <h2>
          From new customer to
          <br />
          <span className="text-[#C65A19]">collected EMI in five steps</span>
        </h2>
      </div>

      <div className="steps-grid">
        {steps.map((step) => (
          <article className="step-card" key={step.number}>
            <div className="step-number">{step.number}</div>

            <h3>{step.title}</h3>

            <p>{step.description}</p>
          </article>
        ))}
      </div>

      <div className="steps-note">
        <p>
          <strong>Why it matters:</strong>{" "}
          You enter a customer and loan once. Every other page, from the
          ledger to the collection list, updates from that single entry.
        </p>
      </div>
    </section>
  );
}