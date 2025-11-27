import Navbar from "@/components/Navbar";
import FeeCalculator from "@/components/FeeCalculator";
import Footer from "@/components/Footer";

export default function Biaya() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <FeeCalculator />
      </main>
      <Footer />
    </div>
  );
}
