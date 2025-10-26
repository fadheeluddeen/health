import { useState } from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const COMMON_SYMPTOMS = [
  "Fever", "Cough", "Headache", "Fatigue", "Sore throat",
  "Shortness of breath", "Body aches", "Nausea", "Dizziness",
  "Chest pain", "Abdominal pain", "Vomiting", "Diarrhea",
  "Skin rash", "Joint pain", "Back pain", "Loss of appetite"
];

interface SymptomInputProps {
  selectedSymptoms: string[];
  onSymptomsChange: (symptoms: string[]) => void;
}

export const SymptomInput = ({ selectedSymptoms, onSymptomsChange }: SymptomInputProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [customSymptom, setCustomSymptom] = useState("");

  const filteredSymptoms = COMMON_SYMPTOMS.filter(
    symptom =>
      symptom.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !selectedSymptoms.includes(symptom)
  );

  const addSymptom = (symptom: string) => {
    if (!selectedSymptoms.includes(symptom)) {
      onSymptomsChange([...selectedSymptoms, symptom]);
    }
    setSearchQuery("");
    setCustomSymptom("");
  };

  const removeSymptom = (symptom: string) => {
    onSymptomsChange(selectedSymptoms.filter(s => s !== symptom));
  };

  const handleCustomSymptomAdd = () => {
    if (customSymptom.trim() && !selectedSymptoms.includes(customSymptom.trim())) {
      addSymptom(customSymptom.trim());
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          placeholder="Search symptoms or type your own..."
          value={customSymptom || searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setCustomSymptom(e.target.value);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && customSymptom.trim()) {
              handleCustomSymptomAdd();
            }
          }}
          className="pl-10 h-12 bg-card border-2 focus-visible:ring-2 focus-visible:ring-primary transition-all"
        />
      </div>

      {selectedSymptoms.length > 0 && (
        <div className="flex flex-wrap gap-2 p-4 bg-muted/50 rounded-lg border-2 border-primary/20">
          {selectedSymptoms.map((symptom) => (
            <Badge
              key={symptom}
              variant="secondary"
              className="px-3 py-2 text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              {symptom}
              <button
                onClick={() => removeSymptom(symptom)}
                className="ml-2 hover:text-destructive transition-colors"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}

      {searchQuery && filteredSymptoms.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 p-4 bg-card border-2 border-border rounded-lg max-h-48 overflow-y-auto">
          {filteredSymptoms.map((symptom) => (
            <Button
              key={symptom}
              variant="outline"
              size="sm"
              onClick={() => addSymptom(symptom)}
              className="justify-start hover:bg-primary hover:text-primary-foreground transition-all"
            >
              {symptom}
            </Button>
          ))}
        </div>
      )}

      {!searchQuery && (
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">Quick select common symptoms:</p>
          <div className="flex flex-wrap gap-2">
            {COMMON_SYMPTOMS.slice(0, 8).map((symptom) => (
              !selectedSymptoms.includes(symptom) && (
                <Badge
                  key={symptom}
                  variant="outline"
                  className="cursor-pointer hover:bg-accent hover:text-accent-foreground transition-all"
                  onClick={() => addSymptom(symptom)}
                >
                  {symptom}
                </Badge>
              )
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
