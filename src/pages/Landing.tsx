import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Sparkles, 
  Download, 
  Zap, 
  Palette, 
  Gift, 
  Star,
  ArrowRight,
  Github,
  Heart
} from "lucide-react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { downloadProjectZip } from "@/lib/siteDownload.ts";

export default function Landing() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Sparkles className="h-6 w-6" />,
      title: "AI-Powered Generation",
      description: "Generate 100 unique T-shirt designs instantly using advanced AI models"
    },
    {
      icon: <Download className="h-6 w-6" />,
      title: "Bulk Download",
      description: "Download all designs as a organized ZIP file with transparent backgrounds"
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Lightning Fast",
      description: "Generate designs in minutes, not hours. Perfect for print-on-demand"
    },
    {
      icon: <Palette className="h-6 w-6" />,
      title: "Multiple Styles",
      description: "10 different art styles per topic - from minimalist to cyberpunk"
    },
    {
      icon: <Gift className="h-6 w-6" />,
      title: "Completely Free",
      description: "No signup, no subscriptions. Just bring your own OpenRouter API key"
    },
    {
      icon: <Star className="h-6 w-6" />,
      title: "Print Ready",
      description: "High-resolution designs optimized for T-shirt printing"
    }
  ];

  const examples = [
    { topic: "Nature", count: "100", color: "bg-green-500" },
    { topic: "Cyberpunk", count: "100", color: "bg-purple-500" },
    { topic: "Anime", count: "100", color: "bg-pink-500" },
    { topic: "Space", count: "100", color: "bg-blue-500" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Navigation */}
      <nav className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img
                src="./logo.svg"
                alt="AI T-Shirt Generator"
                width={32}
                height={32}
                className="rounded-lg"
              />
              <span className="font-bold text-lg">AI T-Shirt Generator</span>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => window.open("https://github.com", "_blank")}
              >
                <Github className="h-4 w-4 mr-2" />
                Open Source
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => downloadProjectZip().catch(() => toast.error("Download failed"))}
              >
                Download Project
              </Button>
              <Button onClick={() => navigate("/generator")}>
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge variant="secondary" className="mb-4">
              <Sparkles className="h-3 w-3 mr-1" />
              100% Free & Open Source
            </Badge>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Generate 100 T-Shirt
              <br />
              Designs Instantly
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Create stunning, print-ready T-shirt designs using AI. No signup required, 
              completely free, and download everything as a ZIP file. Perfect for 
              print-on-demand businesses and creative projects.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button 
                size="lg" 
                onClick={() => navigate("/generator")}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-lg px-8 py-6"
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Start Generating Now
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => window.open("https://openrouter.ai/keys", "_blank")}
                className="text-lg px-8 py-6"
              >
                Get Free API Key
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={() => downloadProjectZip().catch(() => toast.error("Download failed"))}
                className="text-lg px-8 py-6"
              >
                <Download className="mr-2 h-5 w-5" />
                Download Full Project
              </Button>
            </div>

            {/* Example Topics */}
            <div className="flex flex-wrap gap-3 justify-center">
              {examples.map((example, index) => (
                <motion.div
                  key={example.topic}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Badge variant="outline" className="text-sm py-2 px-4">
                    <div className={`w-2 h-2 rounded-full ${example.color} mr-2`} />
                    {example.topic}: {example.count} designs
                  </Badge>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Demo Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl p-8 border">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                    <div className="text-4xl">🎨</div>
                  </div>
                ))}
              </div>
              <div className="text-center mt-6">
                <p className="text-sm text-muted-foreground">
                  Preview: 4 of 100 generated designs
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need for T-Shirt Design
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Professional-grade features that make creating T-shirt designs effortless
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-primary/10 rounded-lg text-primary">
                        {feature.icon}
                      </div>
                      <h3 className="font-semibold text-lg">{feature.title}</h3>
                    </div>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground">
              Generate professional T-shirt designs in just 3 simple steps
            </p>
          </motion.div>

          <div className="space-y-8">
            {[
              {
                step: "1",
                title: "Enter Your API Key",
                description: "Get a free OpenRouter API key and select your preferred AI model. Free models available. Or use Local Mode (no API), which uses curated prompt templates (no AI inference)."
              },
              {
                step: "2", 
                title: "Choose Your Topic",
                description: "Enter any topic like 'Nature', 'Cyberpunk', or 'Anime'. Our AI will generate 10 unique styles for your theme."
              },
              {
                step: "3",
                title: "Download 100 Designs",
                description: "Watch as 100 unique, print-ready T-shirt designs are generated. Download everything as an organized ZIP file."
              }
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="flex items-center gap-6"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Create Amazing T-Shirt Designs?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of creators using our free AI T-shirt design generator
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => navigate("/generator")}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-lg px-8 py-6"
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Start Creating Now
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => window.open("https://github.com", "_blank")}
                className="text-lg px-8 py-6"
              >
                <Github className="mr-2 h-5 w-5" />
                View on GitHub
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <img
                src="./logo.svg"
                alt="AI T-Shirt Generator"
                width={24}
                height={24}
                className="rounded"
              />
              <span className="font-semibold">AI T-Shirt Design Generator</span>
            </div>
            
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>Made with</span>
              <Heart className="h-4 w-4 text-red-500" />
              <span>by the open source community</span>
            </div>
            
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => window.open("https://github.com", "_blank")}
              >
                <Github className="h-4 w-4 mr-2" />
                GitHub
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}