import FeatureCard from "../FeatureCard";
import { Eye } from "lucide-react";

export default function FeatureCardExample() {
  return (
    <FeatureCard
      icon={Eye}
      title="Virtual Tour 360°"
      description="Jelajahi fasilitas pesantren secara virtual sebelum mendaftar"
    />
  );
}
