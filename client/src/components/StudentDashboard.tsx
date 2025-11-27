import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import StatusTracker from "./StatusTracker";
import { FileText, Calendar, ClipboardCheck, Bell, Download, ExternalLink, CheckCircle, AlertCircle } from "lucide-react";
import { Link } from "wouter";

interface StudentDashboardProps {
  studentName?: string;
  registrationId?: string;
}

export default function StudentDashboard({ 
  studentName = "Ahmad Fauzi", 
  registrationId = "PSB-2025-001" 
}: StudentDashboardProps) {
  const documents = [
    { name: "Foto 3x4", status: "uploaded" },
    { name: "Kartu Keluarga", status: "uploaded" },
    { name: "Akta Kelahiran", status: "uploaded" },
    { name: "Rapor Terakhir", status: "pending" },
    { name: "Sertifikat Prestasi", status: "optional" },
  ];

  const uploadedCount = documents.filter(d => d.status === "uploaded").length;
  const requiredCount = documents.filter(d => d.status !== "optional").length;
  const docProgress = (uploadedCount / requiredCount) * 100;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Selamat Datang, {studentName}!</h1>
          <p className="text-muted-foreground">No. Pendaftaran: {registrationId}</p>
        </div>
        <Badge variant="secondary" className="self-start">Gelombang 1</Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Status Pendaftaran</CardTitle>
          <CardDescription>Pantau progres pendaftaran Anda secara real-time</CardDescription>
        </CardHeader>
        <CardContent>
          <StatusTracker
            currentStatus="verifikasi"
            dates={{
              daftar: "15 Nov 2025",
              verifikasi: "Dalam proses",
              jadwal_tes: "",
              hasil_tes: "",
              diterima: "",
              ditolak: "",
            }}
          />
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              Kelengkapan Berkas
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium">{uploadedCount}/{requiredCount}</span>
              </div>
              <Progress value={docProgress} className="h-2" />
            </div>
            
            <div className="space-y-2">
              {documents.map((doc, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <span className={doc.status === "pending" ? "text-foreground" : "text-muted-foreground"}>
                    {doc.name}
                  </span>
                  {doc.status === "uploaded" && (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  )}
                  {doc.status === "pending" && (
                    <AlertCircle className="h-4 w-4 text-yellow-500" />
                  )}
                  {doc.status === "optional" && (
                    <Badge variant="outline" className="text-xs">Opsional</Badge>
                  )}
                </div>
              ))}
            </div>

            <Button variant="outline" size="sm" className="w-full gap-2" data-testid="button-upload-docs">
              <FileText className="h-4 w-4" />
              Upload Berkas
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Calendar className="h-4 w-4 text-primary" />
              Jadwal Tes
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-lg bg-muted text-center">
              <p className="text-sm text-muted-foreground mb-1">Menunggu jadwal tes</p>
              <p className="text-xs text-muted-foreground">
                Jadwal akan muncul setelah berkas diverifikasi
              </p>
            </div>
            
            <div className="text-sm text-muted-foreground">
              <p className="font-medium text-foreground mb-2">Tips persiapan:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Siapkan koneksi internet stabil</li>
                <li>Gunakan laptop/PC untuk kenyamanan</li>
                <li>Pastikan browser terbaru</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Bell className="h-4 w-4 text-primary" />
              Notifikasi
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { message: "Berkas sedang dalam proses verifikasi", time: "2 jam lalu", type: "info" },
                { message: "Pendaftaran berhasil disubmit", time: "15 Nov 2025", type: "success" },
              ].map((notif, index) => (
                <div key={index} className="flex items-start gap-3 text-sm">
                  <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                    notif.type === "success" ? "bg-green-500" : "bg-blue-500"
                  }`} />
                  <div>
                    <p>{notif.message}</p>
                    <p className="text-xs text-muted-foreground">{notif.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link href="/virtual-tour">
          <Card className="hover-elevate cursor-pointer h-full">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                <ExternalLink className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">Virtual Tour</p>
                <p className="text-sm text-muted-foreground">Lihat fasilitas</p>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/biaya">
          <Card className="hover-elevate cursor-pointer h-full">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                <ClipboardCheck className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">Info Biaya</p>
                <p className="text-sm text-muted-foreground">Rincian & cicilan</p>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Card className="hover-elevate cursor-pointer">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
              <Download className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-medium">Kartu Pendaftaran</p>
              <p className="text-sm text-muted-foreground">Download PDF</p>
            </div>
          </CardContent>
        </Card>

        <Link href="/cbt">
          <Card className="hover-elevate cursor-pointer h-full">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                <ClipboardCheck className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">Latihan CBT</p>
                <p className="text-sm text-muted-foreground">Simulasi tes</p>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
