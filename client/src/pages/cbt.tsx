import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import CBTTest from "@/components/CBTTest";
import CourseRecommendation from "@/components/CourseRecommendation";
import Footer from "@/components/Footer";
import { ClipboardCheck, Clock, FileQuestion, AlertTriangle } from "lucide-react";

export default function CBTPage() {
  const [testState, setTestState] = useState<"intro" | "testing" | "result">("intro");

  if (testState === "testing") {
    return (
      <CBTTest
        onComplete={() => {
          setTestState("result");
        }}
      />
    );
  }

  if (testState === "result") {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 bg-muted/30">
          <CourseRecommendation studentName="Ahmad" />
          <div className="container px-4 pb-12 mx-auto max-w-4xl text-center">
            <Button onClick={() => setTestState("intro")} variant="outline" data-testid="button-retake-test">
              Ulangi Simulasi
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-muted/30">
        <div className="container px-4 py-12 mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">Computer Based Test</Badge>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Tes Potensi Akademik</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Kerjakan tes secara online untuk menentukan program yang sesuai dengan potensi Anda
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardContent className="p-6 text-center">
                <Clock className="h-10 w-10 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-1">30 Menit</h3>
                <p className="text-sm text-muted-foreground">Waktu pengerjaan</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <FileQuestion className="h-10 w-10 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-1">5 Soal</h3>
                <p className="text-sm text-muted-foreground">Pilihan ganda</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <ClipboardCheck className="h-10 w-10 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-1">Auto-Submit</h3>
                <p className="text-sm text-muted-foreground">Saat waktu habis</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Petunjuk Pengerjaan</CardTitle>
              <CardDescription>Baca dengan seksama sebelum memulai tes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 text-xs font-medium">1</span>
                  <span>Pastikan koneksi internet Anda stabil selama mengerjakan tes.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 text-xs font-medium">2</span>
                  <span>Tes terdiri dari soal Matematika, Pengetahuan Islam, dan Bahasa Indonesia.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 text-xs font-medium">3</span>
                  <span>Anda dapat menavigasi soal dengan tombol Sebelumnya/Selanjutnya atau melalui grid navigasi.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 text-xs font-medium">4</span>
                  <span>Jawaban akan tersimpan otomatis setiap kali Anda memilih opsi.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 text-xs font-medium">5</span>
                  <span>Tes akan otomatis disubmit ketika waktu habis.</span>
                </li>
              </ul>

              <div className="flex items-start gap-3 p-4 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800">
                <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-yellow-800 dark:text-yellow-200">Perhatian</p>
                  <p className="text-yellow-700 dark:text-yellow-300">
                    Jangan refresh halaman atau menutup browser selama tes berlangsung. 
                    Ini adalah simulasi tes, hasil tidak akan mempengaruhi pendaftaran Anda.
                  </p>
                </div>
              </div>

              <div className="pt-4 flex justify-center">
                <Button size="lg" onClick={() => setTestState("testing")} className="gap-2" data-testid="button-start-test">
                  <ClipboardCheck className="h-5 w-5" />
                  Mulai Tes Sekarang
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
