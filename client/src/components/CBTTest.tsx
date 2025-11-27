import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Clock, ChevronLeft, ChevronRight, Grid3X3, AlertTriangle, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface Question {
  id: number;
  text: string;
  options: string[];
  category: string;
}

const sampleQuestions: Question[] = [
  {
    id: 1,
    text: "Jika 3x + 7 = 22, maka nilai x adalah...",
    options: ["3", "5", "7", "15"],
    category: "Matematika",
  },
  {
    id: 2,
    text: "Siapakah penulis kitab Al-Umm?",
    options: ["Imam Malik", "Imam Syafi'i", "Imam Hanafi", "Imam Hambali"],
    category: "Pengetahuan Islam",
  },
  {
    id: 3,
    text: "Antonim dari kata 'luas' adalah...",
    options: ["Besar", "Sempit", "Tinggi", "Panjang"],
    category: "Bahasa Indonesia",
  },
  {
    id: 4,
    text: "Berapa jumlah rakaat sholat Isya?",
    options: ["2 rakaat", "3 rakaat", "4 rakaat", "5 rakaat"],
    category: "Fiqih",
  },
  {
    id: 5,
    text: "1/2 + 1/4 = ...",
    options: ["1/6", "2/6", "3/4", "1/4"],
    category: "Matematika",
  },
];

interface CBTTestProps {
  onComplete?: (answers: Record<number, string>) => void;
}

export default function CBTTest({ onComplete }: CBTTestProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const [showGrid, setShowGrid] = useState(false);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (timeLeft > 0 && !isSubmitted) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && !isSubmitted) {
      handleSubmit();
    }
  }, [timeLeft, isSubmitted]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleAnswer = (value: string) => {
    setAnswers({ ...answers, [sampleQuestions[currentQuestion].id]: value });
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    setShowSubmitDialog(false);
    onComplete?.(answers);
  };

  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / sampleQuestions.length) * 100;

  if (isSubmitted) {
    return (
      <div className="min-h-[500px] flex items-center justify-center">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Tes Selesai!</h2>
            <p className="text-muted-foreground mb-4">
              Anda telah menjawab {answeredCount} dari {sampleQuestions.length} soal.
            </p>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              Hasil akan diumumkan dalam 3 hari kerja
            </Badge>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-40 bg-background border-b">
        <div className="container max-w-4xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-md",
                timeLeft < 300 ? "bg-destructive/10 text-destructive" : "bg-muted"
              )}>
                <Clock className="h-4 w-4" />
                <span className="font-mono font-semibold">{formatTime(timeLeft)}</span>
              </div>
              <Badge variant="outline">
                Soal {currentQuestion + 1} / {sampleQuestions.length}
              </Badge>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setShowGrid(true)}
                data-testid="button-cbt-grid"
              >
                <Grid3X3 className="h-5 w-5" />
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => setShowSubmitDialog(true)}
                data-testid="button-cbt-submit"
              >
                Selesai
              </Button>
            </div>
          </div>
          <Progress value={progress} className="mt-2 h-2" />
        </div>
      </div>

      <div className="container max-w-4xl mx-auto px-4 py-8">
        <Card>
          <CardContent className="p-6 md:p-8">
            <Badge className="mb-4">{sampleQuestions[currentQuestion].category}</Badge>
            
            <h2 className="text-xl md:text-2xl font-medium mb-8 leading-relaxed">
              {currentQuestion + 1}. {sampleQuestions[currentQuestion].text}
            </h2>

            <RadioGroup
              value={answers[sampleQuestions[currentQuestion].id] || ""}
              onValueChange={handleAnswer}
              className="space-y-3"
            >
              {sampleQuestions[currentQuestion].options.map((option, index) => (
                <div
                  key={index}
                  className={cn(
                    "flex items-center space-x-3 p-4 rounded-lg border hover-elevate cursor-pointer",
                    answers[sampleQuestions[currentQuestion].id] === option && "border-primary bg-primary/5"
                  )}
                  onClick={() => handleAnswer(option)}
                >
                  <RadioGroupItem
                    value={option}
                    id={`option-${index}`}
                    data-testid={`radio-option-${index}`}
                  />
                  <Label
                    htmlFor={`option-${index}`}
                    className="flex-1 cursor-pointer font-normal"
                  >
                    {String.fromCharCode(65 + index)}. {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>

        <div className="flex justify-between items-center mt-6">
          <Button
            variant="outline"
            onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
            disabled={currentQuestion === 0}
            className="gap-2"
            data-testid="button-cbt-prev"
          >
            <ChevronLeft className="h-4 w-4" />
            Sebelumnya
          </Button>
          
          <Button
            onClick={() => setCurrentQuestion(Math.min(sampleQuestions.length - 1, currentQuestion + 1))}
            disabled={currentQuestion === sampleQuestions.length - 1}
            className="gap-2"
            data-testid="button-cbt-next"
          >
            Selanjutnya
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Dialog open={showGrid} onOpenChange={setShowGrid}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Navigasi Soal</DialogTitle>
            <DialogDescription>
              Klik nomor soal untuk langsung menuju soal tersebut
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-5 gap-2 py-4">
            {sampleQuestions.map((q, index) => (
              <Button
                key={q.id}
                variant={answers[q.id] ? "default" : "outline"}
                size="sm"
                className={cn(
                  "h-10 w-10",
                  currentQuestion === index && "ring-2 ring-ring"
                )}
                onClick={() => {
                  setCurrentQuestion(index);
                  setShowGrid(false);
                }}
                data-testid={`button-cbt-nav-${index}`}
              >
                {index + 1}
              </Button>
            ))}
          </div>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-primary" />
              <span>Terjawab</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded border" />
              <span>Belum dijawab</span>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-500" />
              Konfirmasi Submit
            </DialogTitle>
            <DialogDescription>
              Anda telah menjawab {answeredCount} dari {sampleQuestions.length} soal.
              {answeredCount < sampleQuestions.length && (
                <span className="text-destructive block mt-2">
                  Masih ada {sampleQuestions.length - answeredCount} soal yang belum dijawab!
                </span>
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setShowSubmitDialog(false)}>
              Kembali ke Tes
            </Button>
            <Button onClick={handleSubmit} data-testid="button-cbt-confirm-submit">
              Ya, Submit Jawaban
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
