import { Check, Circle, Clock, FileCheck, Calendar, Trophy, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

export type RegistrationStatus = 
  | "daftar"
  | "verifikasi"
  | "jadwal_tes"
  | "hasil_tes"
  | "diterima"
  | "ditolak";

interface StatusStep {
  id: RegistrationStatus;
  label: string;
  description: string;
  icon: React.ReactNode;
  date?: string;
}

const steps: StatusStep[] = [
  {
    id: "daftar",
    label: "Pendaftaran",
    description: "Formulir telah disubmit",
    icon: <FileCheck className="h-5 w-5" />,
  },
  {
    id: "verifikasi",
    label: "Verifikasi Berkas",
    description: "Berkas sedang diperiksa",
    icon: <Clock className="h-5 w-5" />,
  },
  {
    id: "jadwal_tes",
    label: "Jadwal Tes",
    description: "Tes dijadwalkan",
    icon: <Calendar className="h-5 w-5" />,
  },
  {
    id: "hasil_tes",
    label: "Hasil Tes",
    description: "Nilai telah diumumkan",
    icon: <Trophy className="h-5 w-5" />,
  },
  {
    id: "diterima",
    label: "Diterima",
    description: "Selamat bergabung!",
    icon: <GraduationCap className="h-5 w-5" />,
  },
];

interface StatusTrackerProps {
  currentStatus: RegistrationStatus;
  dates?: Record<RegistrationStatus, string>;
}

export default function StatusTracker({ currentStatus, dates }: StatusTrackerProps) {
  const currentIndex = steps.findIndex((s) => s.id === currentStatus);
  
  const getStepState = (index: number) => {
    if (currentStatus === "ditolak" && index === steps.length - 1) return "rejected";
    if (index < currentIndex) return "completed";
    if (index === currentIndex) return "current";
    return "upcoming";
  };

  return (
    <div className="w-full">
      <div className="hidden md:flex items-center justify-between relative">
        <div className="absolute top-6 left-0 right-0 h-1 bg-muted -z-10" />
        <div
          className="absolute top-6 left-0 h-1 bg-primary -z-10 transition-all duration-500"
          style={{ width: `${(currentIndex / (steps.length - 1)) * 100}%` }}
        />
        
        {steps.map((step, index) => {
          const state = getStepState(index);
          return (
            <div key={step.id} className="flex flex-col items-center relative">
              <div
                className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center border-4 transition-all duration-300",
                  state === "completed" && "bg-primary border-primary text-primary-foreground",
                  state === "current" && "bg-primary border-primary text-primary-foreground ring-4 ring-primary/30 animate-pulse",
                  state === "upcoming" && "bg-muted border-muted-foreground/30 text-muted-foreground",
                  state === "rejected" && "bg-destructive border-destructive text-destructive-foreground"
                )}
              >
                {state === "completed" ? <Check className="h-5 w-5" /> : step.icon}
              </div>
              <div className="mt-3 text-center">
                <p className={cn(
                  "font-medium text-sm",
                  state === "upcoming" && "text-muted-foreground"
                )}>
                  {step.label}
                </p>
                {dates?.[step.id] && (
                  <p className="text-xs text-muted-foreground mt-1">{dates[step.id]}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="md:hidden space-y-4">
        {steps.map((step, index) => {
          const state = getStepState(index);
          return (
            <div key={step.id} className="flex items-start gap-4">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center border-2 shrink-0",
                    state === "completed" && "bg-primary border-primary text-primary-foreground",
                    state === "current" && "bg-primary border-primary text-primary-foreground ring-2 ring-primary/30",
                    state === "upcoming" && "bg-muted border-muted-foreground/30 text-muted-foreground"
                  )}
                >
                  {state === "completed" ? <Check className="h-4 w-4" /> : step.icon}
                </div>
                {index < steps.length - 1 && (
                  <div className={cn(
                    "w-0.5 h-8 mt-2",
                    index < currentIndex ? "bg-primary" : "bg-muted"
                  )} />
                )}
              </div>
              <div className="pt-1">
                <p className={cn(
                  "font-medium",
                  state === "upcoming" && "text-muted-foreground"
                )}>
                  {step.label}
                </p>
                <p className="text-sm text-muted-foreground">{step.description}</p>
                {dates?.[step.id] && (
                  <p className="text-xs text-muted-foreground mt-1">{dates[step.id]}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
