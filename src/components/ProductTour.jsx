
import { useState, useEffect, useRef, useCallback } from "react";
import "./ProductTour.css";

// English screenshots
import dashboardEn from "../assets/product tour/english/dashboard.png";
import loanEn from "../assets/product tour/english/loan-create-form.png";
import customerEn from "../assets/product tour/english/customer-page.png";
import collectionEn from "../assets/product tour/english/collection-page.png";
import ledgerEn from "../assets/product tour/english/ledger-page.png";
import vehicleEn from "../assets/product tour/english/vehicle-page.png";
import investorEn from "../assets/product tour/english/investor-page.png";
import usersEn from "../assets/product tour/english/user-management-page.png";

// Tamil screenshots
import dashboardTa from "../assets/product tour/tamil/dashboard.png";
import loanTa from "../assets/product tour/tamil/loan-create-form.png";
import customerTa from "../assets/product tour/tamil/customer-page.png";
import collectionTa from "../assets/product tour/tamil/collection-page.png";
import ledgerTa from "../assets/product tour/tamil/ledger-page.png";
import vehicleTa from "../assets/product tour/tamil/vehicle-page.png";
import investorTa from "../assets/product tour/tamil/investor-page.png";
import usersTa from "../assets/product tour/tamil/user-management-page.png";

const slides = [
  {
    en: { title: "Dashboard", image: dashboardEn },
    ta: { title: "டாஷ்போர்டு", image: dashboardTa },
  },
  {
    en: { title: "Loan Creation Form", image: loanEn },
    ta: { title: "கடன் உருவாக்கும் படிவம்", image: loanTa },
  },
  {
    en: { title: "Customer Management", image: customerEn },
    ta: { title: "வாடிக்கையாளர் மேலாண்மை", image: customerTa },
  },
  {
    en: { title: "Collection Management", image: collectionEn },
    ta: { title: "வசூல் மேலாண்மை", image: collectionTa },
  },
  {
    en: { title: "Ledger Management", image: ledgerEn },
    ta: { title: "கணக்குப் பேரேடு", image: ledgerTa },
  },
  {
    en: { title: "Vehicle Management", image: vehicleEn },
    ta: { title: "வாகன மேலாண்மை", image: vehicleTa },
  },
  {
    en: { title: "Investor Management", image: investorEn },
    ta: { title: "முதலீட்டாளர் மேலாண்மை", image: investorTa },
  },
  {
    en: { title: "User Management", image: usersEn },
    ta: { title: "பயனர் மேலாண்மை", image: usersTa },
  },
];

// Add one clone at each end
const extendedSlides = [
  slides[slides.length - 1],
  ...slides,
  slides[0],
];

export default function ProductTour() {
  const [language, setLanguage] = useState("en");

  // Index 1 = first actual slide
  const [activeIndex, setActiveIndex] = useState(1);

  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const carouselRef = useRef(null);
  const activeIndexRef = useRef(1);
  const isDraggingRef = useRef(false);
  const scrollTimerRef = useRef(null);

  const dragRef = useRef({
    startX: 0,
    scrollLeft: 0,
    pointerId: null,
    moved: false,
  });

  // Convert extended index into actual slide index
  const getRealIndex = (index) => {
    if (index === 0) return slides.length - 1;
    if (index === slides.length + 1) return 0;
    return index - 1;
  };

  // Update active index
  const updateActiveIndex = (index) => {
    activeIndexRef.current = index;
    setActiveIndex(index);
  };

  // Scroll to a slide
  const scrollToSlide = useCallback((index, behavior = "smooth") => {
    const container = carouselRef.current;
    if (!container) return;

    const slide = container.children[index];
    if (!slide) return;

    container.scrollTo({
      left: slide.offsetLeft - container.offsetLeft,
      behavior,
    });

    updateActiveIndex(index);
  }, []);

  // Move to next slide
  const nextSlide = useCallback(() => {
    const next = activeIndexRef.current + 1;
    scrollToSlide(next);
  }, [scrollToSlide]);

  // Move to previous slide
  const prevSlide = useCallback(() => {
    const previous = activeIndexRef.current - 1;
    scrollToSlide(previous);
  }, [scrollToSlide]);

  // Autoplay
  useEffect(() => {
    if (isHovered || isDragging) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(interval);
  }, [isHovered, isDragging, nextSlide]);

  // Detect active slide while scrolling
  const handleScroll = () => {
    const container = carouselRef.current;
    if (!container) return;

    const children = Array.from(container.children);

    let closestIndex = 0;
    let minDistance = Infinity;

    children.forEach((child, index) => {
      const distance = Math.abs(
        child.offsetLeft -
        container.offsetLeft -
        container.scrollLeft
      );

      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    updateActiveIndex(closestIndex);

    // Wait until smooth scrolling finishes before resetting clone
    clearTimeout(scrollTimerRef.current);

    scrollTimerRef.current = setTimeout(() => {
      if (isDraggingRef.current) return;

      if (closestIndex === slides.length + 1) {
        // Last clone -> first actual slide
        scrollToSlide(1, "instant");
      } else if (closestIndex === 0) {
        // First clone -> last actual slide
        scrollToSlide(slides.length, "instant");
      }
    }, 120);
  };

  // Mouse drag
  const handlePointerDown = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;

    const container = carouselRef.current;
    if (!container) return;

    isDraggingRef.current = true;
    setIsDragging(true);

    dragRef.current = {
      startX: e.clientX,
      scrollLeft: container.scrollLeft,
      pointerId: e.pointerId,
      moved: false,
    };

    container.setPointerCapture(e.pointerId);
    container.classList.add("is-dragging");
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;

    const container = carouselRef.current;
    if (!container) return;

    const distance = e.clientX - dragRef.current.startX;

    if (Math.abs(distance) > 5) {
      dragRef.current.moved = true;
    }

    container.scrollLeft =
      dragRef.current.scrollLeft - distance;
  };

  const handlePointerUp = (e) => {
    if (!isDraggingRef.current) return;

    const container = carouselRef.current;

    isDraggingRef.current = false;
    setIsDragging(false);

    if (
      container &&
      container.hasPointerCapture(e.pointerId)
    ) {
      container.releasePointerCapture(e.pointerId);
    }

    container?.classList.remove("is-dragging");

    // Snap to the nearest slide after dragging
    if (container) {
      const children = Array.from(container.children);

      let closestIndex = 0;
      let minDistance = Infinity;

      children.forEach((child, index) => {
        const distance = Math.abs(
          child.offsetLeft -
          container.offsetLeft -
          container.scrollLeft
        );

        if (distance < minDistance) {
          minDistance = distance;
          closestIndex = index;
        }
      });

      scrollToSlide(closestIndex);
    }

    dragRef.current.pointerId = null;
  };

  // Arrow and pagination navigation
  const goToSlide = (realIndex) => {
    const normalized =
      ((realIndex % slides.length) + slides.length) %
      slides.length;

    scrollToSlide(normalized + 1);
  };

  // Language switching
  const changeLanguage = (lang) => {
    setLanguage(lang);
    scrollToSlide(1, "instant");
  };

  // Clean up timer
  useEffect(() => {
    return () => clearTimeout(scrollTimerRef.current);
  }, []);

  return (
    <section className="product-tour-section" id="product-tour">

      {/* Section Heading - Always English */}
      <div className="product-tour-heading">
        <span className="tour-label">PRODUCT TOUR</span>

        <h2>
          See how NidhiPay moves from login to{" "}
          <span className="text-[#C65A19]">reports</span>
        </h2>

        <p>
          Explore every feature and discover how NidhiPay
          simplifies your daily finance management.
        </p>
      </div>

      {/* Language Toggle */}
      <div className="tour-language-wrapper">
        <div className="tour-language-toggle">
          <button
            onClick={() => changeLanguage("en")}
            className={language === "en" ? "active" : ""}
          >
            English
          </button>

          <button
            onClick={() => changeLanguage("ta")}
            className={language === "ta" ? "active" : ""}
          >
            தமிழ்
          </button>
        </div>
      </div>

      {/* Carousel */}
      <div
        className="tour-carousel-wrapper"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >

        {/* Previous */}
        <button
          className="tour-arrow tour-prev"
          onClick={prevSlide}
          aria-label="Previous screenshot"
        >
          &#8249;
        </button>

        <div
          ref={carouselRef}
          className="tour-carousel"
          onScroll={handleScroll}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          {extendedSlides.map((slide, index) => {
            const content = slide[language];
            const realIndex = getRealIndex(index);

            return (
              <div
                key={index}
                className={`tour-slide ${
                  activeIndex === index ? "active-slide" : ""
                }`}
              >
                <div className="tour-card">

                  {/* Card Header */}
                  <div className="tour-card-header">
                    <div className="tour-step">
                      {String(realIndex + 1).padStart(2, "0")}
                    </div>

                    <div className="tour-title-content">
                      <h3>{content.title}</h3>

                      <p>
                        {language === "en"
                          ? "Explore NidhiPay features"
                          : "NidhiPay அம்சங்களைப் பாருங்கள்"}
                      </p>
                    </div>

                    <span className="tour-step-label">
                      STEP {String(realIndex + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Screenshot */}
                  <div className="tour-image-wrapper">
                    <img
                      src={content.image}
                      alt={content.title}
                      draggable="false"
                    />
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Next */}
        <button
          className="tour-arrow tour-next"
          onClick={nextSlide}
          aria-label="Next screenshot"
        >
          &#8250;
        </button>
      </div>

      {/* Pagination */}
      <div className="tour-pagination">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`tour-dot ${
              getRealIndex(activeIndex) === index ? "active" : ""
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="tour-scroll-indicator">
        <span>↓</span>
        Scroll to explore
      </div>

    </section>
  );
}
