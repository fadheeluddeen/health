import { useState } from "react";
import { MapPin, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

interface LocationPromptProps {
  onLocationObtained: (location: { latitude: number; longitude: number }) => void;
}

export const LocationPrompt = ({ onLocationObtained }: LocationPromptProps) => {
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  const handleGetLocation = () => {
    setIsGettingLocation(true);

    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser");
      setIsGettingLocation(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const location = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };
        onLocationObtained(location);
        toast.success("Location obtained successfully");
        setIsGettingLocation(false);
      },
      (error) => {
        console.error("Error getting location:", error);
        toast.error("Unable to get your location. Using default location.");
        // Fallback to default location (e.g., New York City)
        onLocationObtained({ latitude: 40.7128, longitude: -74.0060 });
        setIsGettingLocation(false);
      }
    );
  };

  return (
    <Card className="border-2 border-primary/20 gradient-card">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
          <div className="p-4 bg-primary/10 rounded-full">
            <MapPin className="h-8 w-8 text-primary" />
          </div>
        </div>
        <CardTitle className="text-2xl">Find Nearby Hospitals</CardTitle>
        <CardDescription>
          We need your location to recommend nearby hospitals based on your condition
        </CardDescription>
      </CardHeader>
      <CardContent className="flex justify-center">
        <Button
          onClick={handleGetLocation}
          disabled={isGettingLocation}
          size="lg"
          className="gap-2 shadow-glow"
        >
          {isGettingLocation ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Getting Location...
            </>
          ) : (
            <>
              <MapPin className="h-5 w-5" />
              Enable Location Access
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
};
