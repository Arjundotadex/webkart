import { useState, useEffect } from "react";
import { LoadingAnimation } from "./components/LoadingAnimation";
import { ScrollProgressBar } from "./components/ScrollProgressBar";
import { CustomCursor } from "./components/CustomCursor";
import { GrainOverlay } from "./components/GrainOverlay";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { LogoMarquee } from "./components/LogoMarquee";
import { CoreValueSection } from "./components/CoreValueSection";
import { LCSSection } from "./components/LCSSection";
import { Services } from "./components/Services";
import { Projects } from "./components/Projects";
import { Testimonials } from "./components/Testimonials";
import { Pricing } from "./components/Pricing";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  // Optimize scroll performance
  useEffect(() => {
    if (!isLoading) {
      // Add smooth scroll polyfill for better cross-browser support
      document.documentElement.style.scrollBehavior = 'smooth';
    }
  }, [isLoading]);

  if (isLoading) {
    return <LoadingAnimation />;
  }

  return (
    <div className="min-h-screen bg-black overflow-x-hidden" style={{ scrollBehavior: 'smooth' }}>
      <CustomCursor />
      <GrainOverlay />
      <ScrollProgressBar />
      <Navbar />
      <Hero />
      <LogoMarquee />
      <CoreValueSection />
      <LCSSection />
      <Services />
      <Projects />
      <Testimonials />
      <Pricing />
      <CTA />
      <Footer />
    </div>
  );
}