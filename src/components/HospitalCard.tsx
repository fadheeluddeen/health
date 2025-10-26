import { MapPin, Phone, Star, Navigation, Clock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Hospital {
  id: string;
  name: string;
  specialization: string[];
  distance: number;
  rating: number;
  contact: string;
  address: string;
  available24x7: boolean;
}

interface HospitalCardProps {
  hospital: Hospital;
}

export const HospitalCard = ({ hospital }: HospitalCardProps) => {
  const handleGetDirections = () => {
    // In production, this would open maps with directions
    window.open(
      `https://www.google.com/maps/search/${encodeURIComponent(hospital.address)}`,
      "_blank"
    );
  };

  const handleCall = () => {
    window.location.href = `tel:${hospital.contact}`;
  };

  return (
    <Card className="border-2 hover:border-primary/50 hover:shadow-lg transition-all duration-300 gradient-card">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-xl mb-2">{hospital.name}</CardTitle>
            <CardDescription className="flex items-center gap-1 text-sm">
              <MapPin className="h-4 w-4" />
              {hospital.distance} km away
            </CardDescription>
          </div>
          <div className="flex items-center gap-1 bg-warning/10 px-3 py-1 rounded-full">
            <Star className="h-4 w-4 fill-warning text-warning" />
            <span className="font-semibold text-sm">{hospital.rating}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {hospital.specialization.map((spec, idx) => (
            <Badge key={idx} variant="secondary" className="bg-secondary/80">
              {spec}
            </Badge>
          ))}
          {hospital.available24x7 && (
            <Badge variant="outline" className="bg-success/10 text-success border-success/30">
              <Clock className="h-3 w-3 mr-1" />
              24×7
            </Badge>
          )}
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-start gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <span>{hospital.address}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Phone className="h-4 w-4 flex-shrink-0" />
            <span>{hospital.contact}</span>
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <Button
            onClick={handleGetDirections}
            className="flex-1 gap-2"
            variant="default"
          >
            <Navigation className="h-4 w-4" />
            Directions
          </Button>
          <Button
            onClick={handleCall}
            className="flex-1 gap-2"
            variant="secondary"
          >
            <Phone className="h-4 w-4" />
            Call
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
