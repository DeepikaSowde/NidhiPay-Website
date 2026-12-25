import {
  Bike,
  CarFront,
  Truck,
  Landmark,
} from "lucide-react";

const audiences = [
  {
    icon: Bike,
    title: "Two-wheeler financers",
    description: "Bike and scooter loans.",
  },
  {
    icon: CarFront,
    title: "Three-wheeler financers",
    description: "Auto and goods carrier loans.",
  },
  {
    icon: Truck,
    title: "Four-wheeler financers",
    description: "Car and commercial vehicle loans.",
  },
  {
    icon: Landmark,
    title: "Local lenders",
    description: "Independent and licensed finance businesses.",
  },
];

export default function WhoItsFor() {
  return (
    <section className="bg-[#f1f4f1] px-5 py-16 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-12 text-center">
          <span className="inline-flex rounded-full bg-[#e2f2e9] px-4 py-2 text-[11px] tracking-[1.4px] text-[#146747]">
            WHO IT'S FOR
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#064E38] sm:text-4xl">
            Made for{" "}
            <span className="text-[#C65A19]">every kind of lender</span>
          </h2>
        </div>

        {/* Audience Cards */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((item, index) => {
            const Icon = item.icon;

            return (
              <article
                key={index}
                className="group min-h-[210px] rounded-[26px] bg-white p-7 shadow-[0_9px_22px_rgba(15,48,34,0.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(15,48,34,0.12)]"
              >
                <div className="mb-7 flex h-[58px] w-[58px] items-center justify-center rounded-[17px] bg-[#edf7f1] text-[#126b4b] shadow-[inset_2px_2px_6px_rgba(20,55,38,0.10)] transition-transform duration-300 group-hover:scale-105">
                  <Icon size={27} strokeWidth={2} />
                </div>

                <h3 className="mb-3 text-[18px] font-bold leading-snug text-[#06422f]">
                  {item.title}
                </h3>

                <p className="text-[15px] leading-relaxed text-[#626d67]">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}