import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Bike,
  CarFront,
  Truck,
  Landmark,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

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
  const sectionRef = useRef(null);
  const labelRef = useRef(null);
  const headingRef = useRef(null);
  const cardRefs = useRef([]);
  const iconRefs = useRef([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(labelRef.current, { y: 20, opacity: 0 });
      gsap.set(headingRef.current, { y: 26, opacity: 0 });
      gsap.set(cardRefs.current, { y: 34, scale: 0.94, opacity: 0 });
      gsap.set(iconRefs.current, { scale: 0.8, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          end: "bottom 15%",
          toggleActions: "restart reset restart reset",
        },
      });

      tl.to(labelRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.45,
        ease: "power3.out",
      })
        .to(
          headingRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power3.out",
          },
          "-=0.25"
        )
        .to(
          cardRefs.current,
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.55,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.25"
        )
        .to(
          iconRefs.current,
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            stagger: 0.1,
            ease: "back.out(1.6)",
          },
          "-=0.65"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white px-5 py-16 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-12 text-center">
          <div ref={labelRef} className="flex items-center justify-center gap-4">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#D9EEE5] sm:w-14"
            />
            <span className="inline-flex rounded-full bg-[#EAF8F2] px-5 py-1.5 text-xs font-semibold tracking-[2px] text-[#075B43]">
              WHO IT&apos;S FOR
            </span>
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#D9EEE5] sm:w-14"
            />
          </div>

          <h2
            ref={headingRef}
            className="mt-5 text-3xl font-bold tracking-tight text-[#064E38] sm:text-4xl"
          >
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
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className="group min-h-[210px] rounded-[26px] bg-white p-7 shadow-[0_9px_22px_rgba(15,48,34,0.07)] transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(15,48,34,0.12)]"
              >
                <div
                  ref={(el) => {
                    iconRefs.current[index] = el;
                  }}
                  className="mb-7 flex h-[58px] w-[58px] items-center justify-center rounded-[17px] bg-[#edf7f1] text-[#126b4b] shadow-[inset_2px_2px_6px_rgba(20,55,38,0.10)] transition-transform duration-300 group-hover:scale-105"
                >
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
