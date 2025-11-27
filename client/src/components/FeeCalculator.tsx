import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Calculator, Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const feeItems = [
  { label: "Uang Pangkal", amount: 15000000, type: "sekali" },
  { label: "SPP Bulanan", amount: 2500000, type: "bulanan" },
  { label: "Seragam (3 stel)", amount: 1500000, type: "sekali" },
  { label: "Buku & Perlengkapan", amount: 2000000, type: "sekali" },
  { label: "Asrama (per tahun)", amount: 6000000, type: "tahunan" },
];

export default function FeeCalculator() {
  const [downPaymentPercent, setDownPaymentPercent] = useState(30);
  const [duration, setDuration] = useState(12);

  const totalSekali = feeItems
    .filter((f) => f.type === "sekali")
    .reduce((sum, f) => sum + f.amount, 0);
  
  const totalTahunan = feeItems
    .filter((f) => f.type === "tahunan")
    .reduce((sum, f) => sum + f.amount, 0);

  const totalBiayaMasuk = totalSekali + totalTahunan;
  const downPayment = (totalBiayaMasuk * downPaymentPercent) / 100;
  const sisaCicilan = totalBiayaMasuk - downPayment;
  const cicilanPerBulan = sisaCicilan / duration;

  const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container px-4 mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Transparansi Biaya</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Rincian biaya pendidikan yang jelas dan kalkulator cicilan
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Rincian Biaya
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="h-4 w-4 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Biaya dapat berubah sesuai kebijakan pesantren</p>
                  </TooltipContent>
                </Tooltip>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {feeItems.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-3 border-b last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-medium">{item.label}</span>
                      <Badge variant="secondary" className="text-xs">
                        {item.type === "sekali" && "Sekali bayar"}
                        {item.type === "bulanan" && "Per bulan"}
                        {item.type === "tahunan" && "Per tahun"}
                      </Badge>
                    </div>
                    <span className="font-semibold">{formatRupiah(item.amount)}</span>
                  </div>
                ))}
                
                <div className="pt-4 mt-4 border-t-2 border-primary">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold">Total Biaya Masuk</span>
                    <span className="text-xl font-bold text-primary">
                      {formatRupiah(totalBiayaMasuk)}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    *Belum termasuk SPP bulanan
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                Kalkulator Cicilan
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <Label>Uang Muka (DP)</Label>
                  <Badge variant="outline">{downPaymentPercent}%</Badge>
                </div>
                <Slider
                  value={[downPaymentPercent]}
                  onValueChange={(v) => setDownPaymentPercent(v[0])}
                  min={20}
                  max={70}
                  step={5}
                  data-testid="slider-dp"
                />
                <p className="text-sm text-muted-foreground">
                  DP: {formatRupiah(downPayment)}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <Label>Durasi Cicilan</Label>
                  <Badge variant="outline">{duration} bulan</Badge>
                </div>
                <Slider
                  value={[duration]}
                  onValueChange={(v) => setDuration(v[0])}
                  min={3}
                  max={24}
                  step={3}
                  data-testid="slider-duration"
                />
              </div>

              <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                <p className="text-sm text-muted-foreground mb-1">Cicilan per bulan</p>
                <p className="text-3xl font-bold text-primary">
                  {formatRupiah(cicilanPerBulan)}
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Sisa: {formatRupiah(sisaCicilan)} selama {duration} bulan
                </p>
              </div>

              <div className="text-sm text-muted-foreground">
                <p className="flex items-center gap-2">
                  <Info className="h-4 w-4" />
                  Simulasi ini tidak termasuk biaya administrasi
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
