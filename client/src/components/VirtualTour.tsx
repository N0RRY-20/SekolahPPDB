import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ZoomIn, ZoomOut, Maximize2, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

import asramaImage from "@assets/generated_images/pesantren_dormitory_room.png";
import kelasImage from "@assets/generated_images/islamic_school_classroom_interior.png";
import masjidImage from "@assets/generated_images/mosque_interior_prayer_hall.png";

const locations = [
  { id: "asrama", label: "Asrama", image: asramaImage, description: "Kamar asrama yang nyaman dengan fasilitas lengkap untuk santri" },
  { id: "kelas", label: "Kelas", image: kelasImage, description: "Ruang kelas modern dengan AC dan perlengkapan pembelajaran digital" },
  { id: "masjid", label: "Masjid", image: masjidImage, description: "Masjid utama pesantren untuk ibadah dan kajian bersama" },
];

export default function VirtualTour() {
  const [activeLocation, setActiveLocation] = useState(0);
  const [zoom, setZoom] = useState(1);

  const currentLocation = locations[activeLocation];

  const handlePrev = () => {
    setActiveLocation((prev) => (prev === 0 ? locations.length - 1 : prev - 1));
    setZoom(1);
  };

  const handleNext = () => {
    setActiveLocation((prev) => (prev === locations.length - 1 ? 0 : prev + 1));
    setZoom(1);
  };

  return (
    <section className="py-16 md:py-24">
      <div className="container px-4 mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Virtual Tour 360°</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Jelajahi fasilitas pesantren dari rumah Anda
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {locations.map((loc, index) => (
            <Button
              key={loc.id}
              variant={activeLocation === index ? "default" : "outline"}
              size="sm"
              onClick={() => { setActiveLocation(index); setZoom(1); }}
              data-testid={`button-tour-${loc.id}`}
            >
              {loc.label}
            </Button>
          ))}
        </div>

        <Card className="relative overflow-hidden rounded-lg">
          <div 
            className="relative h-[300px] md:h-[500px] overflow-hidden bg-muted cursor-move"
          >
            <img
              src={currentLocation.image}
              alt={currentLocation.label}
              className="w-full h-full object-cover transition-transform duration-300"
              style={{ transform: `scale(${zoom})` }}
              data-testid={`img-tour-${currentLocation.id}`}
            />
            
            <Button
              size="icon"
              variant="ghost"
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white hover:bg-black/70"
              onClick={handlePrev}
              data-testid="button-tour-prev"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            
            <Button
              size="icon"
              variant="ghost"
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white hover:bg-black/70"
              onClick={handleNext}
              data-testid="button-tour-next"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>

            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
              <div className="bg-black/60 backdrop-blur-sm text-white px-4 py-2 rounded-md">
                <p className="font-semibold">{currentLocation.label}</p>
                <p className="text-sm text-gray-200">{currentLocation.description}</p>
              </div>
              
              <div className="flex gap-2">
                <Button
                  size="icon"
                  variant="ghost"
                  className="bg-black/50 text-white hover:bg-black/70"
                  onClick={() => setZoom(Math.max(1, zoom - 0.2))}
                  data-testid="button-tour-zoom-out"
                >
                  <ZoomOut className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="bg-black/50 text-white hover:bg-black/70"
                  onClick={() => setZoom(Math.min(2, zoom + 0.2))}
                  data-testid="button-tour-zoom-in"
                >
                  <ZoomIn className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="bg-black/50 text-white hover:bg-black/70"
                  data-testid="button-tour-fullscreen"
                >
                  <Maximize2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-2 p-4 bg-muted/50">
            {locations.map((_, index) => (
              <button
                key={index}
                onClick={() => { setActiveLocation(index); setZoom(1); }}
                className={cn(
                  "w-2 h-2 rounded-full transition-all",
                  activeLocation === index ? "bg-primary w-6" : "bg-muted-foreground/30"
                )}
                data-testid={`button-tour-dot-${index}`}
              />
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}
