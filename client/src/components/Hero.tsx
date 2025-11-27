import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import heroImage from "@assets/generated_images/islamic_boarding_school_entrance.png";

export default function Hero() {
  return (
    <section className="relative min-h-[600px] flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
      
      <div className="container relative z-10 px-4 py-20 mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-sm font-medium rounded-full bg-primary/20 text-primary-foreground backdrop-blur-sm border border-primary/30">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Pendaftaran Tahun Ajaran 2025/2026 Dibuka
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Wujudkan Generasi{" "}
            <span className="text-primary">Qurani</span> Berakhlak Mulia
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
            Daftarkan putra-putri Anda di pesantren modern dengan kurikulum terpadu. 
            Pantau status pendaftaran secara real-time dan ikuti tes secara online.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Link href="/daftar">
              <Button size="lg" className="gap-2" data-testid="button-hero-daftar">
                Daftar Sekarang
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/virtual-tour">
              <Button size="lg" variant="outline" className="gap-2 bg-white/10 backdrop-blur-sm border-white/30 text-white" data-testid="button-hero-tour">
                <Play className="h-4 w-4" />
                Virtual Tour
              </Button>
            </Link>
          </div>
          
          <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/20">
            <div>
              <p className="text-3xl font-bold text-white">500+</p>
              <p className="text-sm text-gray-300">Santri Aktif</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">50+</p>
              <p className="text-sm text-gray-300">Pengajar Berkualitas</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">95%</p>
              <p className="text-sm text-gray-300">Tingkat Kelulusan</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
