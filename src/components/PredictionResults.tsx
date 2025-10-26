import { AlertCircle, Activity, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface Prediction {
  condition: string;
  probability: number;
  severity: "low" | "medium" | "high";
  description: string;
  recommendations: string[];
}

interface PredictionResultsProps {
  predictions: Prediction[];
}

const severityConfig = {
  low: {
    color: "text-success",
    bg: "bg-success/10",
    border: "border-success/30",
    icon: Activity,
  },
  medium: {
    color: "text-warning",
    bg: "bg-warning/10",
    border: "border-warning/30",
    icon: TrendingUp,
  },
  high: {
    color: "text-emergency",
    bg: "bg-emergency/10",
    border: "border-emergency/30",
    icon: AlertCircle,
  },
};

export const PredictionResults = ({ predictions }: PredictionResultsProps) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-6">
        <Activity className="h-6 w-6 text-primary" />
        <h2 className="text-2xl font-bold">Analysis Results</h2>
      </div>

      {predictions.map((prediction, index) => {
        const config = severityConfig[prediction.severity];
        const Icon = config.icon;

        return (
          <Card
            key={index}
            className={`border-2 ${config.border} hover:shadow-lg transition-all duration-300 gradient-card`}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className={`h-5 w-5 ${config.color}`} />
                    <CardTitle className="text-xl">{prediction.condition}</CardTitle>
                  </div>
                  <CardDescription>{prediction.description}</CardDescription>
                </div>
                <Badge
                  variant="outline"
                  className={`${config.bg} ${config.color} border-0 font-semibold uppercase text-xs`}
                >
                  {prediction.severity} Risk
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Match Confidence</span>
                  <span className="font-semibold">{prediction.probability}%</span>
                </div>
                <Progress value={prediction.probability} className="h-2" />
              </div>

              <div className="space-y-2 pt-2">
                <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                  Recommendations
                </h4>
                <ul className="space-y-2">
                  {prediction.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <span className="text-primary mt-0.5">•</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        );
      })}

      <Card className="border-2 border-primary/20 bg-primary/5">
        <CardContent className="pt-6">
          <p className="text-sm text-center text-muted-foreground">
            <strong className="text-foreground">Important:</strong> This analysis is for informational purposes only and
            should not replace professional medical advice. Please consult with a healthcare provider for proper diagnosis
            and treatment.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
