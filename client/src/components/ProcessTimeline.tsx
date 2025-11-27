import { FileText, CheckCircle, Calendar, ClipboardCheck, GraduationCap } from "lucide-react";

const processSteps = [
  {
    icon: FileText,
    title: "Isi Formulir",
    description: "Lengkapi data diri dan upload berkas persyaratan",
  },
  {
    icon: CheckCircle,
    title: "Verifikasi",
    description: "Tim kami memeriksa kelengkapan berkas Anda",
  },
  {
    icon: Calendar,
    title: "Jadwal Tes",
    description: "Dapatkan jadwal tes CBT sesuai gelombang",
  },
  {
    icon: ClipboardCheck,
    title: "Ikuti Tes",
    description: "Kerjakan tes potensi akademik secara online",
  },
  {
    icon: GraduationCap,
    title: "Pengumuman",
    description: "Lihat hasil dan rekomendasi penjurusan",
  },
];

export default function ProcessTimeline() {
  return (
    <section className="py-16 md:py-24">
      <div className="container px-4 mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Alur Pendaftaran</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Proses pendaftaran yang mudah dan transparan
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-border" />
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="relative flex flex-col items-center text-center">
                <div className="relative z-10 w-24 h-24 rounded-full bg-card border-2 border-primary flex items-center justify-center mb-4">
                  <step.icon className="h-10 w-10 text-primary" />
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </span>
                </div>
                <h3 className="font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
