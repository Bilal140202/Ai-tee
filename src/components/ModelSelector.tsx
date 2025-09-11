import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot, Zap } from "lucide-react";
import { motion } from "framer-motion";

interface ModelSelectorProps {
  selectedModel: string;
  onModelChange: (model: string) => void;
}

export const FREE_MODELS = [
  {
    id: "google/gemma-2-9b-it:free",
    name: "Gemma 2 9B (Free)",
    description: "Great for creative text generation"
  },
  {
    id: "deepseek/deepseek-r1:free", 
    name: "DeepSeek R1 (Free)",
    description: "Excellent for structured outputs"
  },
  {
    id: "moonshotai/kimi-k2:free",
    name: "Kimi K2 (Free)", 
    description: "Balanced performance"
  }
];

export function ModelSelector({ selectedModel, onModelChange }: ModelSelectorProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5" />
            AI Model Selection
          </CardTitle>
          <CardDescription>
            Choose a free AI model for generating design prompts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="model-select">Model</Label>
            <Select value={selectedModel} onValueChange={onModelChange}>
              <SelectTrigger id="model-select">
                <SelectValue placeholder="Select a free model" />
              </SelectTrigger>
              <SelectContent>
                {FREE_MODELS.map((model) => (
                  <SelectItem key={model.id} value={model.id}>
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-green-500" />
                      <div>
                        <div className="font-medium">{model.name}</div>
                        <div className="text-xs text-muted-foreground">{model.description}</div>
                      </div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}