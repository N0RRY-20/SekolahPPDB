import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturesSection from "@/components/FeaturesSection";
import ProcessTimeline from "@/components/ProcessTimeline";
import VirtualTour from "@/components/VirtualTour";
import FeeCalculator from "@/components/FeeCalculator";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <FeaturesSection />
        <ProcessTimeline />
        <VirtualTour />
        <FeeCalculator />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
