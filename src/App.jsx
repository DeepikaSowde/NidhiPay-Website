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
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <Highlights />
      <ProblemSection />
      <AboutSection />
      <ProductTour />
      <KeyFeatures />
      <Walkthrough />
      <HowItWorks />
      <WhoItsFor />
      <PricingSection />
      <Footer />
    </>
  );
}

export default App;