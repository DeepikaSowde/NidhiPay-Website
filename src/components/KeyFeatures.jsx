import "./KeyFeatures.css";
import {
  Scissors,
  CircleDollarSign,
  RefreshCw,
  Layers3,
  Smartphone,
  Languages,
} from "lucide-react";

const features = [
  {
    number: "01",
    title: "Mid-way closure",
    description:
      "Close a loan part-way through its tenure with the correct balance calculated.",
    icon: Scissors,
  },
  {
    number: "02",
    title: "Foreclosure",
    description:
      "Handle early full repayment using the rules set in Settings.",
    icon: CircleDollarSign,
  },
  {
    number: "03",
    title: "Reloan",
    description:
      "Issue a new loan to a returning customer with its own configuration.",
    icon: RefreshCw,
  },
  {
    number: "04",
    title: "Automatic updates",
    description:
      "One new loan updates the loan, customer, ledger and dashboards together.",
    icon: Layers3,
  },
  {
    number: "05",
    title: "Web and mobile",
    description:
      "Use it from the office computer or from a phone in the field.",
    icon: Smartphone,
  },
  {
    number: "06",
    title: "Tamil and English",
    description:
      "Switch the interface between the two languages.",
    icon: Languages,
  },
];

export default function KeyFeatures() {
  return (
    <section className="key-features-section" id="features">
      <div className="key-features-heading">
        <span className="section-eyebrow">KEY FEATURES</span>
        <h2>
          Built for{" "}
          <span className="text-[#C65A19]">real lending situations</span>
        </h2>
      </div>

      <div className="key-features-stack">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <article
              className="feature-card"
              key={feature.number}
              style={{ "--card-index": index }}
            >
              <div className="feature-card-content">
                <span className="feature-number">{feature.number}</span>

                <div className="feature-icon">
                  <Icon size={25} strokeWidth={1.8} />
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}