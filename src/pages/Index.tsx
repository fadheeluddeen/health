import { useState } from "react";
import { Activity, Heart, Stethoscope, MapPin, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SymptomInput } from "@/components/SymptomInput";
import { PredictionResults } from "@/components/PredictionResults";
import { HospitalCard } from "@/components/HospitalCard";
import { EmergencyButton } from "@/components/EmergencyButton";
import { LocationPrompt } from "@/components/LocationPrompt";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

// Mock hospital data - in production, this would come from a database or API
const MOCK_HOSPITALS = [
  {
    id: "1",
    name: "City General Hospital",
    specialization: ["Emergency Care", "General Medicine", "Surgery"],
    distance: 2.3,
    rating: 4.5,
    contact: "+1-555-0100",
    address: "123 Medical Center Dr, Downtown",
    available24x7: true,
  },
  {
    id: "2",
    name: "St. Mary's Medical Center",
    specialization: ["Cardiology", "Neurology", "Internal Medicine"],
    distance: 3.7,
    rating: 4.7,
    contact: "+1-555-0200",
    address: "456 Healthcare Blvd, Midtown",
    available24x7: true,
  },
  {
    id: "3",
    name: "Regional Specialty Clinic",
    specialization: ["Pediatrics", "Orthopedics", "Dermatology"],
    distance: 5.1,
    rating: 4.3,
    contact: "+1-555-0300",
    address: "789 Wellness Ave, Uptown",
    available24x7: false,
  },
];

const Index = () => {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [predictions, setPredictions] = useState<any[]>([]);
  const [hospitals, setHospitals] = useState<any[]>([]);
  const [userLocation, setUserLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [step, setStep] = useState<"input" | "results" | "hospitals">("input");

  const handleAnalyze = async () => {
    if (selectedSymptoms.length === 0) {
      toast.error("Please select at least one symptom");
      return;
    }

    setIsAnalyzing(true);

    try {
      const { data, error } = await supabase.functions.invoke("analyze-symptoms", {
        body: { symptoms: selectedSymptoms },
      });

      if (error) {
        console.error("Error analyzing symptoms:", error);
        toast.error("Failed to analyze symptoms. Please try again.");
        return;
      }

      if (data && data.predictions) {
        setPredictions(data.predictions);
        setStep("results");
        toast.success("Analysis complete!");
      } else {
        toast.error("Unexpected response format from analysis");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("An error occurred during analysis");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleLocationObtained = (location: { latitude: number; longitude: number }) => {
    setUserLocation(location);
    // In production, filter hospitals by distance using actual coordinates
    // For now, we'll just show mock data
    setHospitals(MOCK_HOSPITALS);
  };

  const handleFindHospitals = () => {
    setStep("hospitals");
  };

  const handleStartOver = () => {
    setSelectedSymptoms([]);
    setPredictions([]);
    setHospitals([]);
    setUserLocation(null);
    setStep("input");
  };

  return (
    <div className="min-h-screen gradient-hero">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary rounded-lg shadow-glow">
                <Stethoscope className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  Medi Portal
                </h1>
                <p className="text-sm text-muted-foreground">AI-Powered Health Assistant</p>
              </div>
            </div>
            <EmergencyButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        {step === "input" && (
          <div className="text-center mb-12 space-y-4">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl animate-pulse-slow" />
                <div className="relative p-6 bg-primary/10 rounded-full">
                  <Heart className="h-16 w-16 text-primary" />
                </div>
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              How are you feeling today?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Describe your symptoms, and our AI will help identify possible conditions and recommend nearby hospitals
            </p>
          </div>
        )}

        {/* Content based on step */}
        <div className="max-w-4xl mx-auto">
          {step === "input" && (
            <Card className="border-2 shadow-lg gradient-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-primary" />
                  Select Your Symptoms
                </CardTitle>
                <CardDescription>
                  Choose from common symptoms or type your own. The more specific you are, the better our analysis.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <SymptomInput
                  selectedSymptoms={selectedSymptoms}
                  onSymptomsChange={setSelectedSymptoms}
                />
                <Button
                  onClick={handleAnalyze}
                  disabled={selectedSymptoms.length === 0 || isAnalyzing}
                  size="lg"
                  className="w-full gap-2 shadow-glow"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Analyzing Symptoms...
                    </>
                  ) : (
                    <>
                      <Activity className="h-5 w-5" />
                      Analyze Symptoms ({selectedSymptoms.length})
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          )}

          {step === "results" && (
            <div className="space-y-6">
              <PredictionResults predictions={predictions} />
              
              {!userLocation ? (
                <LocationPrompt onLocationObtained={handleLocationObtained} />
              ) : (
                <div className="flex gap-4">
                  <Button
                    onClick={handleFindHospitals}
                    size="lg"
                    className="flex-1 gap-2 shadow-glow"
                  >
                    <MapPin className="h-5 w-5" />
                    View Recommended Hospitals
                  </Button>
                  <Button
                    onClick={handleStartOver}
                    size="lg"
                    variant="outline"
                    className="gap-2"
                  >
                    Start Over
                  </Button>
                </div>
              )}
            </div>
          )}

          {step === "hospitals" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="h-6 w-6 text-primary" />
                  <h2 className="text-2xl font-bold">Recommended Hospitals</h2>
                </div>
                <Button onClick={handleStartOver} variant="outline">
                  Start Over
                </Button>
              </div>

              <p className="text-muted-foreground">
                Based on your symptoms and location, here are the best hospitals nearby:
              </p>

              <div className="grid gap-4">
                {hospitals.map((hospital) => (
                  <HospitalCard key={hospital.id} hospital={hospital} />
                ))}
              </div>

              {hospitals.length === 0 && (
                <Card className="border-2 border-dashed">
                  <CardContent className="py-12 text-center">
                    <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-lg text-muted-foreground">
                      No hospitals found in your area. Try adjusting your search criteria.
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-16 py-8 bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p className="mb-2">
            <strong>Disclaimer:</strong> This tool provides information based on symptoms but is not a substitute for
            professional medical advice, diagnosis, or treatment.
          </p>
          <p>Always seek the advice of qualified healthcare providers with any questions regarding medical conditions.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
