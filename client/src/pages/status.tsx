import Navbar from "@/components/Navbar";
import StudentDashboard from "@/components/StudentDashboard";
import Footer from "@/components/Footer";

export default function Status() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-muted/30">
        <div className="container px-4 py-8 mx-auto max-w-7xl">
          <StudentDashboard />
        </div>
      </main>
      <Footer />
    </div>
  );
}
