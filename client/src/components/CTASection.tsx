import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container px-4 mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-2xl bg-primary p-8 md:p-12 text-center">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxjaXJjbGUgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjEpIiBjeD0iMjAiIGN5PSIyMCIgcj0iMiIvPjwvZz48L3N2Zz4=')] opacity-50" />
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-sm font-medium rounded-full bg-white/20 text-primary-foreground">
              <Calendar className="h-4 w-4" />
              Pendaftaran Gelombang 1 Berakhir: 28 Februari 2025
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Bergabunglah dengan Keluarga Besar Pesantren
            </h2>
            
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Jangan lewatkan kesempatan untuk mendapatkan pendidikan terbaik. 
              Kuota terbatas untuk setiap gelombang pendaftaran!
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/daftar">
                <Button size="lg" variant="secondary" className="gap-2" data-testid="button-cta-daftar">
                  Daftar Sekarang
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/virtual-tour">
                <Button size="lg" variant="outline" className="gap-2 bg-transparent border-primary-foreground/30 text-primary-foreground" data-testid="button-cta-tour">
                  Lihat Fasilitas
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
