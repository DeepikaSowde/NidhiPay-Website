import { useEffect, useState } from "react";
import "./HowItWorks.css";

const steps = [
  {
    number: "01",
    title: "Log in",
    description: "Admin or collection agent signs in with their own role.",
  },
  {
    number: "02",
    title: "Add customer",
    description: "Fill in the customer details through a simple form.",
  },
  {
    number: "03",
    title: "Create loan",
    description: "Enter principal, document charges, vehicle and referral details.",
  },
  {
    number: "04",
    title: "Auto-update",
    description: "Loan, customer, ledger and dashboards update instantly.",
  },
  {
    number: "05",
    title: "Collect and track",
    description: "Record EMIs, monitor overdue alerts and send reminders.",
  },
];

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(-1);

  useEffect(() => {
    const items = document.querySelectorAll(".timeline-item");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveStep(Number(entry.target.dataset.index));
          }
        });
      },
      {
        rootMargin: "-40% 0px -45% 0px",
        threshold: 0,
      }
    );

    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  const progress = activeStep < 0 ? 0 : (activeStep / (steps.length - 1)) * 100;

  return (
    <section id="how-it-works" className="how-section">
      <div className="how-container">
        <div className="how-heading">
          <div className="flex items-center justify-center gap-4">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#D9EEE5] sm:w-14"
            />
            <span className="inline-flex rounded-full bg-[#EAF8F2] px-5 py-1.5 text-xs font-semibold tracking-[2px] text-[#075B43]">
              HOW IT WORKS
            </span>
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#D9EEE5] sm:w-14"
            />
          </div>
          <h2>Simple steps. Smarter finance.</h2>
          <p>
            Everything you need to manage your lending business,
            connected in one place.
          </p>
        </div>

        <div className="timeline">
          <div className="timeline-track">
            <div
              className="timeline-progress"
              style={{ height: `${progress}%` }}
            />
          </div>

          {steps.map((step, index) => (
            <div
              className="timeline-item"
              key={step.number}
              data-index={index}
            >
              <div
                className={`timeline-marker ${
                  activeStep >= index ? "active" : ""
                }`}
              >
                <span>{step.number}</span>
              </div>

              <div className="timeline-card">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}