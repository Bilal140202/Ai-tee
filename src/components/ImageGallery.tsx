import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Download, Eye, Grid, List } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  genre: string;
  blob?: Blob;
}

interface ImageGalleryProps {
  images: GeneratedImage[];
  onDownloadAll: () => void;
  isDownloading: boolean;
}

export function ImageGallery({ images, onDownloadAll, isDownloading }: ImageGalleryProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedImage, setSelectedImage] = useState<GeneratedImage | null>(null);

  if (images.length === 0) return null;

  const downloadSingleImage = (image: GeneratedImage) => {
    const link = document.createElement("a");
    link.href = image.url;
    link.download = `tshirt-design-${image.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Gallery Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Generated Designs ({images.length})</h3>
              <p className="text-sm text-muted-foreground">
                High-quality T-shirt designs ready for download
              </p>
            </div>
            
            <div className="flex gap-2">
              <div className="flex border rounded-lg">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
              
              <Button
                onClick={onDownloadAll}
                disabled={isDownloading || images.length === 0}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
              >
                {isDownloading ? (
                  <>
                    <Download className="mr-2 h-4 w-4 animate-bounce" />
                    Creating ZIP...
                  </>
                ) : (
                  <>
                    <Download className="mr-2 h-4 w-4" />
                    Download All ({images.length})
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Image Grid */}
      <div className={
        viewMode === "grid" 
          ? "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
          : "space-y-4"
      }>
        <AnimatePresence>
          {(images).map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                <CardContent className="p-2">
                  {viewMode === "grid" ? (
                    <div className="space-y-2">
                      <div 
                        className="relative aspect-square overflow-hidden rounded-lg bg-muted"
                        onClick={() => setSelectedImage(image)}
                      >
                        <img
                          src={image.url}
                          alt="T-shirt design"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                          <Eye className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        className="w-full"
                        onClick={(e) => {
                          e.stopPropagation();
                          downloadSingleImage(image);
                        }}
                      >
                        <Download className="h-3 w-3 mr-1" />
                        Download
                      </Button>
                    </div>
                  ) : (
                    <div className="flex gap-4 items-center">
                      <div 
                        className="w-20 h-20 rounded-lg overflow-hidden bg-muted cursor-pointer"
                        onClick={() => setSelectedImage(image)}
                      >
                        <img
                          src={image.url}
                          alt="T-shirt design"
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                      <div className="flex-1 flex justify-end">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => downloadSingleImage(image)}
                        >
                          <Download className="h-3 w-3 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Image Preview Dialog */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Design Preview</DialogTitle>
          </DialogHeader>
          {selectedImage && (
            <div className="space-y-4">
              <div className="flex justify-center">
                <img
                  src={selectedImage.url}
                  alt="T-shirt design preview"
                  className="max-w-full max-h-96 object-contain rounded-lg"
                />
              </div>
              <Button
                onClick={() => downloadSingleImage(selectedImage)}
                className="w-full"
              >
                <Download className="mr-2 h-4 w-4" />
                Download This Design
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}