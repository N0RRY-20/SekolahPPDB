import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Star, CheckCircle, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface CourseTrack {
  id: string;
  name: string;
  description: string;
  matchScore: number;
  subjects: string[];
  duration: string;
  isRecommended?: boolean;
}

interface CourseRecommendationProps {
  tracks?: CourseTrack[];
  studentName?: string;
}

const defaultTracks: CourseTrack[] = [
  {
    id: "tahfidz",
    name: "Program Tahfidz",
    description: "Program unggulan untuk menghafal Al-Quran 30 juz dengan metode mutqin dan pemahaman tajwid yang baik.",
    matchScore: 85,
    subjects: ["Hafalan Al-Quran", "Tajwid & Qira'at", "Tafsir Dasar", "Bahasa Arab"],
    duration: "3 tahun",
    isRecommended: true,
  },
  {
    id: "kitab",
    name: "Program Kitab Kuning",
    description: "Program pendalaman ilmu agama melalui kajian kitab-kitab klasik dengan metode bandongan dan sorogan.",
    matchScore: 72,
    subjects: ["Nahwu Shorof", "Fiqih", "Ushul Fiqih", "Hadits", "Tauhid"],
    duration: "4 tahun",
  },
  {
    id: "reguler",
    name: "Program Reguler",
    description: "Program terpadu dengan kurikulum nasional plus penguatan keislaman dan pembinaan karakter.",
    matchScore: 65,
    subjects: ["Kurikulum Nasional", "Bahasa Arab", "Tahsin", "Akhlak"],
    duration: "3 tahun",
  },
];

export default function CourseRecommendation({ 
  tracks = defaultTracks, 
  studentName = "Calon Santri" 
}: CourseRecommendationProps) {
  return (
    <section className="py-16 md:py-24">
      <div className="container px-4 mx-auto max-w-5xl">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">Hasil Analisis</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Rekomendasi Program untuk {studentName}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Berdasarkan nilai input dan minat yang Anda berikan, berikut rekomendasi program yang sesuai
          </p>
        </div>

        <div className="space-y-6">
          {tracks.map((track, index) => (
            <Card
              key={track.id}
              className={cn(
                "relative overflow-visible",
                track.isRecommended && "border-primary ring-1 ring-primary"
              )}
            >
              {track.isRecommended && (
                <div className="absolute -top-3 left-6">
                  <Badge className="gap-1">
                    <Star className="h-3 w-3" />
                    Rekomendasi Untuk Anda
                  </Badge>
                </div>
              )}
              
              <CardHeader className={cn(track.isRecommended && "pt-6")}>
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div>
                    <CardTitle className="text-xl flex items-center gap-2">
                      <BookOpen className="h-5 w-5 text-primary" />
                      {track.name}
                    </CardTitle>
                    <CardDescription className="mt-2 text-base">
                      {track.description}
                    </CardDescription>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-sm text-muted-foreground">Kecocokan</p>
                    <p className={cn(
                      "text-2xl font-bold",
                      track.matchScore >= 80 ? "text-primary" : 
                      track.matchScore >= 60 ? "text-yellow-600 dark:text-yellow-400" : 
                      "text-muted-foreground"
                    )}>
                      {track.matchScore}%
                    </p>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <Progress value={track.matchScore} className="h-2" />
                
                <div className="flex flex-wrap gap-2">
                  {track.subjects.map((subject) => (
                    <Badge key={subject} variant="secondary" className="gap-1">
                      <CheckCircle className="h-3 w-3" />
                      {subject}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>Durasi: {track.duration}</span>
                  </div>
                  <Button
                    variant={track.isRecommended ? "default" : "outline"}
                    className="gap-2"
                    data-testid={`button-course-${track.id}`}
                  >
                    Pelajari Lebih Lanjut
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
