import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, EyeOff, Key, ExternalLink } from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Switch } from "@/components/ui/switch";

interface ApiKeyInputProps {
  onApiKeyChange: (key: string) => void;
  useLocal: boolean;
  onUseLocalChange: (useLocal: boolean) => void;
}

export function ApiKeyInput({ onApiKeyChange, useLocal, onUseLocalChange }: ApiKeyInputProps) {
  const [apiKey, setApiKey] = useState("");
  const [showKey, setShowKey] = useState(false);

  useEffect(() => {
    // Load API key from localStorage on component mount
    const savedKey = localStorage.getItem("openrouter_api_key");
    if (savedKey) {
      setApiKey(savedKey);
      onApiKeyChange(savedKey);
    }
  }, [onApiKeyChange]);

  const handleKeyChange = (value: string) => {
    setApiKey(value);
    localStorage.setItem("openrouter_api_key", value);
    onApiKeyChange(value);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="border-2 border-dashed border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key className="h-5 w-5" />
            OpenRouter API Key
          </CardTitle>
          <CardDescription>
            Enter your OpenRouter API key to generate AI prompts. Free models available!
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="font-medium">Use Local Mode (no API)</div>
              <div className="text-xs text-muted-foreground">
                Uses built-in, high-quality prompt templates. No AI inference is run locally.
              </div>
            </div>
            <Switch checked={useLocal} onCheckedChange={onUseLocalChange} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="api-key">API Key</Label>
            <div className="relative">
              <Input
                id="api-key"
                type={showKey ? "text" : "password"}
                placeholder="sk-or-..."
                value={apiKey}
                onChange={(e) => handleKeyChange(e.target.value)}
                className="pr-10"
                disabled={useLocal}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowKey(!showKey)}
                disabled={useLocal}
              >
                {showKey ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Don't have an API key?</span>
            <Button
              variant="link"
              size="sm"
              className="h-auto p-0"
              onClick={() => window.open("https://openrouter.ai/keys", "_blank")}
              disabled={useLocal}
            >
              Get one free <ExternalLink className="ml-1 h-3 w-3" />
            </Button>
          </div>
          
          <div className="text-xs text-muted-foreground bg-muted/50 p-3 rounded-lg">
            <strong>Free Models Available:</strong> Use models like "google/gemma-2-9b-it:free" or "deepseek/deepseek-r1:free" 
            for free generation. Your key is stored locally and never sent to our servers.
            {useLocal && (
              <div className="mt-1">
                Local mode active: Using curated prompt templates. No model inference is performed.
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}