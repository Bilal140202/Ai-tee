import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, Sparkles } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { Switch } from "@/components/ui/switch";

interface TopicInputProps {
  topic: string;
  onTopicChange: (topic: string) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  disabled: boolean;
  // NEW props to control quotes mode
  quotesMode: boolean;
  onQuotesModeChange: (on: boolean) => void;
}

const EXAMPLE_TOPICS = [
  "Nature & Wildlife", "Anime & Manga", "Cyberpunk", "Vintage Retro", 
  "Space & Sci-Fi", "Music & Bands", "Sports", "Abstract Art",
  "Gaming", "Motivational Quotes"
];

export function TopicInput({ topic, onTopicChange, onGenerate, isGenerating, disabled, quotesMode, onQuotesModeChange }: TopicInputProps) {
  const [showExamples, setShowExamples] = useState(false);

  const handleExampleClick = (example: string) => {
    onTopicChange(example);
    setShowExamples(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5" />
            Design Topic
          </CardTitle>
          <CardDescription>
            Enter a theme or the exact quote text for your T-shirt designs
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* NEW: Quotes Mode Toggle */}
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <div className="font-medium">Quote Typography Mode</div>
              <div className="text-xs text-muted-foreground">
                Optimized for sharp, accurate text. Uses premium typography templates. Your input is used as the exact quote text.
              </div>
            </div>
            <Switch checked={quotesMode} onCheckedChange={onQuotesModeChange} disabled={disabled} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="topic">Topic or Exact Quote</Label>
            <Input
              id="topic"
              placeholder={quotesMode ? `e.g., "Stay Humble Hustle Hard"` : "e.g., Nature, Anime, Cyberpunk, Space..."}
              value={topic}
              onChange={(e) => onTopicChange(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowExamples(!showExamples)}
              className="text-xs"
            >
              {showExamples ? "Hide" : "Show"} Example Topics
            </Button>
            
            {showExamples && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="flex flex-wrap gap-2"
              >
                {EXAMPLE_TOPICS.map((example) => (
                  <Button
                    key={example}
                    variant="secondary"
                    size="sm"
                    onClick={() => handleExampleClick(example)}
                    className="text-xs"
                  >
                    {example}
                  </Button>
                ))}
              </motion.div>
            )}
          </div>

          <Button
            onClick={onGenerate}
            disabled={disabled || !topic.trim() || isGenerating}
            className="w-full"
            size="lg"
          >
            {isGenerating ? (
              <>
                <Sparkles className="mr-2 h-4 w-4 animate-spin" />
                Generating Designs...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate 100 T-Shirt Designs
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}