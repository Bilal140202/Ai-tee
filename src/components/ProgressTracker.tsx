import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Circle, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

interface ProgressStep {
  id: string;
  label: string;
  status: "pending" | "loading" | "completed" | "error";
  progress?: number;
  details?: string;
}

interface ProgressTrackerProps {
  steps: ProgressStep[];
  currentStep?: string;
}

export function ProgressTracker({ steps, currentStep }: ProgressTrackerProps) {
  const getStepIcon = (step: ProgressStep) => {
    switch (step.status) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "loading":
        return <Loader2 className="h-5 w-5 text-blue-500 animate-spin" />;
      case "error":
        return <Circle className="h-5 w-5 text-red-500" />;
      default:
        return <Circle className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const activeSteps = steps.filter(step => step.status !== "pending");
  
  if (activeSteps.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Generation Progress</CardTitle>
          <CardDescription>
            Track the progress of your T-shirt design generation
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {activeSteps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="space-y-2"
            >
              <div className="flex items-center gap-3">
                {getStepIcon(step)}
                <div className="flex-1">
                  <div className="font-medium">{step.label}</div>
                </div>
              </div>
              
              {step.progress !== undefined && step.status === "loading" && (
                <Progress value={step.progress} className="h-2" />
              )}
            </motion.div>
          ))}
        </CardContent>
      </Card>
    </motion.div>
  );
}