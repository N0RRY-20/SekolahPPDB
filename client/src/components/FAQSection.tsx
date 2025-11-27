import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Kapan pendaftaran tahun ajaran 2025/2026 dibuka?",
    answer: "Pendaftaran dibuka mulai 1 Januari 2025 hingga 30 April 2025. Terdapat 3 gelombang pendaftaran dengan kuota terbatas per gelombang.",
  },
  {
    question: "Apa saja persyaratan pendaftaran?",
    answer: "Persyaratan meliputi: Fotokopi KK, Fotokopi Akta Kelahiran, Pas foto 3x4 latar biru, Fotokopi rapor 2 semester terakhir, dan mengisi formulir pendaftaran online.",
  },
  {
    question: "Bagaimana sistem tes seleksi dilakukan?",
    answer: "Tes seleksi dilakukan secara online (CBT) yang mencakup Tes Potensi Akademik, Pengetahuan Agama Islam, dan Psikotes. Waktu pengerjaan adalah 90 menit.",
  },
  {
    question: "Apakah biaya pendidikan bisa dicicil?",
    answer: "Ya, pesantren menyediakan skema cicilan dengan DP minimal 20% dan tenor hingga 24 bulan. Silakan gunakan kalkulator cicilan di halaman Biaya.",
  },
  {
    question: "Program apa saja yang tersedia?",
    answer: "Tersedia 3 program: Program Tahfidz (fokus hafalan Al-Quran 30 juz), Program Kitab Kuning (pendalaman ilmu agama klasik), dan Program Reguler (kurikulum nasional plus keislaman).",
  },
  {
    question: "Bagaimana cara memantau status pendaftaran?",
    answer: "Setelah mendaftar, Anda akan mendapat akun untuk login ke dashboard. Di sana Anda bisa memantau status pendaftaran secara real-time seperti tracking paket.",
  },
];

export default function FAQSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container px-4 mx-auto max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Pertanyaan Umum</h2>
          <p className="text-muted-foreground text-lg">
            Temukan jawaban untuk pertanyaan yang sering diajukan
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-card rounded-lg border px-6"
            >
              <AccordionTrigger
                className="text-left font-medium py-4"
                data-testid={`accordion-trigger-${index}`}
              >
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
