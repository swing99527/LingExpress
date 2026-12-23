import { useEffect, useState } from "react";
import { Toaster } from "./components/ui/sonner";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { Solution } from "./components/Solution";
import { CoverageRegions } from "./components/CoverageRegions";
import { PainPoints } from "./components/PainPoints";
import { Comparison } from "./components/Comparison";
import { UseCases } from "./components/UseCases";
import { Pricing } from "./components/Pricing";
import { Deployment } from "./components/Deployment";
import { Testimonials } from "./components/Testimonials";
import { FAQ } from "./components/FAQ";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-[#0A1D42] focus:font-semibold focus:shadow-lg"
      >
        跳转到主要内容
      </a>
      <header>
        <Navigation />
      </header>
      <main id="main-content" className="flex-1">
        <Hero />
        <Solution />
        <CoverageRegions />
        <PainPoints />
        <Comparison />
        <UseCases />
        <Pricing />
        <Deployment />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      {isClient ? <Toaster /> : null}
    </div>
  );
}
