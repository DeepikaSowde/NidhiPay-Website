import { useEffect, useState, useCallback } from "react";
import Navbar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import Highlights from "./components/Highlights";
import ProblemSection from "./components/ProblemSection";
import AboutSection from "./components/AboutSection";
import ProductTour from "./components/ProductTour";
import KeyFeatures from "./components/KeyFeatures";
import Walkthrough from "./components/Walkthrough";
import HowItWorks from "./components/HowItWorks";
import WhoItsFor from "./components/WhoItsFor";
import PricingSection from "./components/PricingSection";
import LetsConnectSection from "./components/LetsConnectSection";
import Footer from "./components/Footer";
import BookDemoPage from "./components/BookDemoPage";
import TermsAndConditionsPage from "./components/TermsAndConditionsPage";
import PoliciesPage from "./components/PoliciesPage";

function getActiveRoute() {
  if (typeof window === "undefined") return "/";
  const { pathname, hash } = window.location;
  const cleanPath = pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";

  if (cleanPath === "/book-demo" || hash === "#/book-demo") {
    return "/book-demo";
  }
  if (cleanPath === "/terms-and-conditions" || hash === "#/terms-and-conditions") {
    return "/terms-and-conditions";
  }
  if (cleanPath === "/policies" || hash === "#/policies") {
    return "/policies";
  }
  return "/";
}

function App() {
  const [route, setRoute] = useState(getActiveRoute);

  useEffect(() => {
    if (window.location.hash === "#/book-demo") {
      window.history.replaceState({}, "", "/book-demo");
    }
    const syncRoute = () => setRoute(getActiveRoute());
    window.addEventListener("hashchange", syncRoute);
    window.addEventListener("popstate", syncRoute);
    return () => {
      window.removeEventListener("hashchange", syncRoute);
      window.removeEventListener("popstate", syncRoute);
    };
  }, []);

  const navigate = useCallback((path, sectionSelector = "") => {
    window.history.pushState({}, "", path);
    setRoute(getActiveRoute());

    if (sectionSelector) {
      setTimeout(() => {
        const el = document.querySelector(sectionSelector);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, []);

  if (route === "/book-demo") {
    return (
      <BookDemoPage
        onBack={() => {
          navigate("/");
        }}
      />
    );
  }

  if (route === "/terms-and-conditions") {
    return <TermsAndConditionsPage onNavigate={navigate} />;
  }

  if (route === "/policies") {
    return <PoliciesPage onNavigate={navigate} />;
  }

  return (
    <>
      <Navbar onNavigate={navigate} />
      <HeroSection onNavigate={navigate} />
      <Highlights />
      <ProblemSection />
      <AboutSection />
      <ProductTour />
      <KeyFeatures />
      <Walkthrough />
      <HowItWorks />
      <WhoItsFor />
      <PricingSection />
      <LetsConnectSection />
      <Footer onNavigate={navigate} />
    </>
  );
}

export default App;
