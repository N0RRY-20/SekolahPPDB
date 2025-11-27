import FeatureCard from "./FeatureCard";
import { Eye, MonitorPlay, Calculator, Compass, ClipboardCheck, Bell } from "lucide-react";

const features = [
  {
    icon: Eye,
    title: "Virtual Tour 360°",
    description: "Jelajahi asrama, kelas, dan masjid secara virtual sebelum mendaftar.",
  },
  {
    icon: MonitorPlay,
    title: "CBT Terintegrasi",
    description: "Ikuti tes potensi akademik langsung di web tanpa perlu datang ke lokasi.",
  },
  {
    icon: Calculator,
    title: "Transparansi Biaya",
    description: "Rincian biaya jelas dengan kalkulator cicilan interaktif.",
  },
  {
    icon: Compass,
    title: "Algoritma Penjurusan",
    description: "Rekomendasi kelas (Tahfidz/Kitab Kuning) berdasarkan potensi Anda.",
  },
  {
    icon: ClipboardCheck,
    title: "Status Real-time",
    description: "Pantau progres pendaftaran seperti melacak paket belanja online.",
  },
  {
    icon: Bell,
    title: "Notifikasi Update",
    description: "Dapatkan pemberitahuan setiap ada perubahan status pendaftaran.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container px-4 mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Fitur Unggulan</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Sistem pendaftaran modern yang memudahkan orang tua dan calon santri
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
