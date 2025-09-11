import JSZip from "jszip";
import { GeneratedImage } from "./pollinations";

export async function downloadImagesAsZip(images: GeneratedImage[], filename = "tshirt-designs.zip") {
  const zip = new JSZip();
  
  // Group images by genre for organized folder structure
  const imagesByGenre: Record<string, GeneratedImage[]> = {};
  images.forEach(image => {
    const genre = image.genre.toLowerCase().replace(/[^a-z0-9]/g, "-");
    if (!imagesByGenre[genre]) {
      imagesByGenre[genre] = [];
    }
    imagesByGenre[genre].push(image);
  });

  // Add images to zip with organized folder structure
  for (const [genre, genreImages] of Object.entries(imagesByGenre)) {
    const folder = zip.folder(genre);
    
    for (let i = 0; i < genreImages.length; i++) {
      const image = genreImages[i];
      const fileName = `design-${i + 1}.png`;
      
      if (image.blob) {
        folder?.file(fileName, image.blob);
      } else {
        // Fetch the image if blob is not available
        try {
          const response = await fetch(image.url);
          const blob = await response.blob();
          folder?.file(fileName, blob);
        } catch (error) {
          console.error(`Failed to fetch image for zip: ${image.url}`, error);
        }
      }
    }
  }

  // Add a README file with generation details
  const readme = `# AI T-Shirt Design Collection

Generated on: ${new Date().toLocaleString()}
Total designs: ${images.length}
Genres: ${Object.keys(imagesByGenre).join(", ")}

## Usage Instructions
- These designs are optimized for T-shirt printing
- Recommended print size: 10-12 inches width
- Use high-quality printing methods for best results
- Designs include transparent backgrounds where possible

## File Organization
Each folder contains designs for a specific genre/style.
Files are numbered sequentially within each genre.

Generated with AI T-Shirt Design Generator
Visit: ${window.location.origin}
`;

  zip.file("README.txt", readme);

  // Generate and download the zip
  try {
    const content = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(content);
    
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Clean up the URL
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (error) {
    console.error("Failed to create zip file:", error);
    throw new Error("Failed to create download file");
  }
}
