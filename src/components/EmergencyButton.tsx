import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export const EmergencyButton = () => {
  const handleEmergencyCall = () => {
    // In production, this could be location-specific emergency numbers
    window.location.href = "tel:911";
  };

  return (
    <Button
      onClick={handleEmergencyCall}
      size="lg"
      className="bg-emergency hover:bg-emergency/90 text-emergency-foreground shadow-emergency animate-pulse-slow hover:scale-105 transition-all duration-300 gap-2 font-bold"
    >
      <Phone className="h-5 w-5" />
      Emergency Call
    </Button>
  );
};
