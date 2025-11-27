import Navbar from "@/components/Navbar";
import VirtualTour from "@/components/VirtualTour";
import Footer from "@/components/Footer";

export default function VirtualTourPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <VirtualTour />
      </main>
      <Footer />
    </div>
  );
}
