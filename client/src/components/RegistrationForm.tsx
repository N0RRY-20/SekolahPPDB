import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Check, ChevronLeft, ChevronRight, User, MapPin, GraduationCap, FileText, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const steps = [
  { id: 1, title: "Biodata", icon: User },
  { id: 2, title: "Alamat", icon: MapPin },
  { id: 3, title: "Pendidikan", icon: GraduationCap },
  { id: 4, title: "Upload Berkas", icon: FileText },
  { id: 5, title: "Review", icon: Send },
];

interface FormData {
  namaLengkap: string;
  tempatLahir: string;
  tanggalLahir: string;
  jenisKelamin: string;
  namaAyah: string;
  namaIbu: string;
  noTelpon: string;
  email: string;
  alamat: string;
  kota: string;
  provinsi: string;
  kodePos: string;
  asalSekolah: string;
  tahunLulus: string;
  nilaiRataRata: string;
  programPilihan: string;
  alasanMendaftar: string;
}

export default function RegistrationForm() {
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    namaLengkap: "",
    tempatLahir: "",
    tanggalLahir: "",
    jenisKelamin: "",
    namaAyah: "",
    namaIbu: "",
    noTelpon: "",
    email: "",
    alamat: "",
    kota: "",
    provinsi: "",
    kodePos: "",
    asalSekolah: "",
    tahunLulus: "",
    nilaiRataRata: "",
    programPilihan: "",
    alasanMendaftar: "",
  });

  const updateForm = (field: keyof FormData, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const progress = (currentStep / steps.length) * 100;

  const handleSubmit = () => {
    console.log("Form submitted:", formData);
    toast({
      title: "Pendaftaran Berhasil!",
      description: "Data Anda telah kami terima. Silakan cek email untuk informasi selanjutnya.",
    });
  };

  return (
    <div className="container px-4 py-8 mx-auto max-w-4xl">
      <div className="mb-8">
        <div className="hidden md:flex items-center justify-between relative mb-4">
          <div className="absolute top-5 left-0 right-0 h-0.5 bg-muted -z-10" />
          <div
            className="absolute top-5 left-0 h-0.5 bg-primary -z-10 transition-all duration-500"
            style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
          />
          
          {steps.map((step) => (
            <div key={step.id} className="flex flex-col items-center">
              <div
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center border-2 bg-background transition-all",
                  step.id < currentStep && "bg-primary border-primary text-primary-foreground",
                  step.id === currentStep && "border-primary text-primary",
                  step.id > currentStep && "border-muted-foreground/30 text-muted-foreground"
                )}
              >
                {step.id < currentStep ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <step.icon className="h-5 w-5" />
                )}
              </div>
              <span
                className={cn(
                  "text-xs mt-2 font-medium",
                  step.id === currentStep ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {step.title}
              </span>
            </div>
          ))}
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            Step {currentStep}: {steps[currentStep - 1].title}
          </CardTitle>
          <CardDescription>
            {currentStep === 1 && "Lengkapi data pribadi calon santri"}
            {currentStep === 2 && "Masukkan alamat lengkap tempat tinggal"}
            {currentStep === 3 && "Informasi pendidikan sebelumnya"}
            {currentStep === 4 && "Unggah dokumen persyaratan"}
            {currentStep === 5 && "Periksa kembali data pendaftaran Anda"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {currentStep === 1 && (
            <>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="namaLengkap">Nama Lengkap *</Label>
                  <Input
                    id="namaLengkap"
                    value={formData.namaLengkap}
                    onChange={(e) => updateForm("namaLengkap", e.target.value)}
                    placeholder="Masukkan nama lengkap"
                    data-testid="input-nama"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="jenisKelamin">Jenis Kelamin *</Label>
                  <RadioGroup
                    value={formData.jenisKelamin}
                    onValueChange={(v) => updateForm("jenisKelamin", v)}
                    className="flex gap-4"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="L" id="laki" data-testid="radio-laki" />
                      <Label htmlFor="laki">Laki-laki</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="P" id="perempuan" data-testid="radio-perempuan" />
                      <Label htmlFor="perempuan">Perempuan</Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tempatLahir">Tempat Lahir *</Label>
                  <Input
                    id="tempatLahir"
                    value={formData.tempatLahir}
                    onChange={(e) => updateForm("tempatLahir", e.target.value)}
                    placeholder="Kota kelahiran"
                    data-testid="input-tempat-lahir"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tanggalLahir">Tanggal Lahir *</Label>
                  <Input
                    id="tanggalLahir"
                    type="date"
                    value={formData.tanggalLahir}
                    onChange={(e) => updateForm("tanggalLahir", e.target.value)}
                    data-testid="input-tanggal-lahir"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="namaAyah">Nama Ayah *</Label>
                  <Input
                    id="namaAyah"
                    value={formData.namaAyah}
                    onChange={(e) => updateForm("namaAyah", e.target.value)}
                    placeholder="Nama lengkap ayah"
                    data-testid="input-nama-ayah"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="namaIbu">Nama Ibu *</Label>
                  <Input
                    id="namaIbu"
                    value={formData.namaIbu}
                    onChange={(e) => updateForm("namaIbu", e.target.value)}
                    placeholder="Nama lengkap ibu"
                    data-testid="input-nama-ibu"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="noTelpon">No. Telepon/HP *</Label>
                  <Input
                    id="noTelpon"
                    value={formData.noTelpon}
                    onChange={(e) => updateForm("noTelpon", e.target.value)}
                    placeholder="08xxxxxxxxxx"
                    data-testid="input-telepon"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateForm("email", e.target.value)}
                    placeholder="email@contoh.com"
                    data-testid="input-email"
                  />
                </div>
              </div>
            </>
          )}

          {currentStep === 2 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="alamat">Alamat Lengkap *</Label>
                <Textarea
                  id="alamat"
                  value={formData.alamat}
                  onChange={(e) => updateForm("alamat", e.target.value)}
                  placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan, kecamatan"
                  rows={3}
                  data-testid="input-alamat"
                />
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="kota">Kota/Kabupaten *</Label>
                  <Input
                    id="kota"
                    value={formData.kota}
                    onChange={(e) => updateForm("kota", e.target.value)}
                    placeholder="Nama kota"
                    data-testid="input-kota"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="provinsi">Provinsi *</Label>
                  <Select
                    value={formData.provinsi}
                    onValueChange={(v) => updateForm("provinsi", v)}
                  >
                    <SelectTrigger data-testid="select-provinsi">
                      <SelectValue placeholder="Pilih provinsi" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="jawa-barat">Jawa Barat</SelectItem>
                      <SelectItem value="jawa-tengah">Jawa Tengah</SelectItem>
                      <SelectItem value="jawa-timur">Jawa Timur</SelectItem>
                      <SelectItem value="dki-jakarta">DKI Jakarta</SelectItem>
                      <SelectItem value="banten">Banten</SelectItem>
                      <SelectItem value="lainnya">Lainnya</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="kodePos">Kode Pos *</Label>
                  <Input
                    id="kodePos"
                    value={formData.kodePos}
                    onChange={(e) => updateForm("kodePos", e.target.value)}
                    placeholder="12345"
                    data-testid="input-kode-pos"
                  />
                </div>
              </div>
            </>
          )}

          {currentStep === 3 && (
            <>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="asalSekolah">Asal Sekolah *</Label>
                  <Input
                    id="asalSekolah"
                    value={formData.asalSekolah}
                    onChange={(e) => updateForm("asalSekolah", e.target.value)}
                    placeholder="Nama SD/MI/SMP/MTs"
                    data-testid="input-asal-sekolah"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tahunLulus">Tahun Lulus *</Label>
                  <Select
                    value={formData.tahunLulus}
                    onValueChange={(v) => updateForm("tahunLulus", v)}
                  >
                    <SelectTrigger data-testid="select-tahun-lulus">
                      <SelectValue placeholder="Pilih tahun" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2025">2025</SelectItem>
                      <SelectItem value="2024">2024</SelectItem>
                      <SelectItem value="2023">2023</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nilaiRataRata">Nilai Rata-rata Rapor *</Label>
                  <Input
                    id="nilaiRataRata"
                    value={formData.nilaiRataRata}
                    onChange={(e) => updateForm("nilaiRataRata", e.target.value)}
                    placeholder="Contoh: 85.5"
                    data-testid="input-nilai"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="programPilihan">Program Pilihan *</Label>
                  <Select
                    value={formData.programPilihan}
                    onValueChange={(v) => updateForm("programPilihan", v)}
                  >
                    <SelectTrigger data-testid="select-program">
                      <SelectValue placeholder="Pilih program" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tahfidz">Program Tahfidz</SelectItem>
                      <SelectItem value="kitab">Program Kitab Kuning</SelectItem>
                      <SelectItem value="reguler">Program Reguler</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="alasanMendaftar">Alasan Mendaftar</Label>
                <Textarea
                  id="alasanMendaftar"
                  value={formData.alasanMendaftar}
                  onChange={(e) => updateForm("alasanMendaftar", e.target.value)}
                  placeholder="Ceritakan motivasi Anda mendaftar di pesantren ini..."
                  rows={4}
                  data-testid="input-alasan"
                />
              </div>
            </>
          )}

          {currentStep === 4 && (
            <div className="space-y-6">
              {[
                { label: "Foto 3x4 (latar biru)", required: true },
                { label: "Scan Kartu Keluarga", required: true },
                { label: "Scan Akta Kelahiran", required: true },
                { label: "Scan Rapor Terakhir", required: true },
                { label: "Sertifikat Prestasi (opsional)", required: false },
              ].map((doc, index) => (
                <div key={index} className="space-y-2">
                  <Label>
                    {doc.label} {doc.required && "*"}
                  </Label>
                  <div className="border-2 border-dashed rounded-lg p-6 text-center hover-elevate cursor-pointer">
                    <Input
                      type="file"
                      className="hidden"
                      id={`file-${index}`}
                      data-testid={`input-file-${index}`}
                    />
                    <label htmlFor={`file-${index}`} className="cursor-pointer">
                      <FileText className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">
                        Klik untuk upload atau drag & drop file di sini
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Format: JPG, PNG, PDF (maks. 2MB)
                      </p>
                    </label>
                  </div>
                </div>
              ))}
            </div>
          )}

          {currentStep === 5 && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <User className="h-4 w-4" />
                      Data Pribadi
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Nama:</span>
                      <span className="font-medium">{formData.namaLengkap || "-"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Jenis Kelamin:</span>
                      <span className="font-medium">{formData.jenisKelamin === "L" ? "Laki-laki" : formData.jenisKelamin === "P" ? "Perempuan" : "-"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">TTL:</span>
                      <span className="font-medium">{formData.tempatLahir}, {formData.tanggalLahir || "-"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">No. HP:</span>
                      <span className="font-medium">{formData.noTelpon || "-"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Email:</span>
                      <span className="font-medium">{formData.email || "-"}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <GraduationCap className="h-4 w-4" />
                      Data Pendidikan
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Asal Sekolah:</span>
                      <span className="font-medium">{formData.asalSekolah || "-"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tahun Lulus:</span>
                      <span className="font-medium">{formData.tahunLulus || "-"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Nilai Rata-rata:</span>
                      <span className="font-medium">{formData.nilaiRataRata || "-"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Program:</span>
                      <span className="font-medium capitalize">{formData.programPilihan || "-"}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Alamat
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm">
                  <p>{formData.alamat || "-"}</p>
                  <p>{formData.kota}, {formData.provinsi} {formData.kodePos}</p>
                </CardContent>
              </Card>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-between items-center mt-6">
        <Button
          variant="outline"
          onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
          disabled={currentStep === 1}
          className="gap-2"
          data-testid="button-form-prev"
        >
          <ChevronLeft className="h-4 w-4" />
          Kembali
        </Button>

        {currentStep < steps.length ? (
          <Button
            onClick={() => setCurrentStep(Math.min(steps.length, currentStep + 1))}
            className="gap-2"
            data-testid="button-form-next"
          >
            Lanjut
            <ChevronRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button onClick={handleSubmit} className="gap-2" data-testid="button-form-submit">
            <Send className="h-4 w-4" />
            Kirim Pendaftaran
          </Button>
        )}
      </div>
    </div>
  );
}
