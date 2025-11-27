import Navbar from "@/components/Navbar";
import RegistrationForm from "@/components/RegistrationForm";
import Footer from "@/components/Footer";

export default function Daftar() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-muted/30">
        <div className="py-8">
          <div className="container px-4 mx-auto max-w-4xl">
            <h1 className="text-3xl font-bold text-center mb-2">Formulir Pendaftaran</h1>
            <p className="text-muted-foreground text-center mb-8">
              Lengkapi data berikut untuk mendaftar sebagai calon santri
            </p>
          </div>
          <RegistrationForm />
        </div>
      </main>
      <Footer />
    </div>
  );
}
