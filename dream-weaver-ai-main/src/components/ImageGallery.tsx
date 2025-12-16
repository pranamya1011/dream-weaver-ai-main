import { Button } from "@/components/ui/button";
import { Download, Trash2 } from "lucide-react";
import { toast } from "sonner";

export interface GeneratedImageData {
  id: string;
  imageUrl: string;
  prompt: string;
  createdAt: Date;
}

interface ImageGalleryProps {
  images: GeneratedImageData[];
  onDelete: (id: string) => void;
  onSelect: (image: GeneratedImageData) => void;
}

export function ImageGallery({ images, onDelete, onSelect }: ImageGalleryProps) {
  const handleDownload = async (e: React.MouseEvent, imageUrl: string) => {
    e.stopPropagation();
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `generated-image-${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      toast.success("Image downloaded!");
    } catch (error) {
      toast.error("Failed to download");
    }
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    onDelete(id);
    toast.success("Image removed from gallery");
  };

  if (images.length === 0) {
    return null;
  }

  return (
    <div className="w-full max-w-6xl mx-auto mt-12 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">
          Generated Images
          <span className="ml-2 text-sm font-normal text-muted-foreground">
            ({images.length})
          </span>
        </h2>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((image, index) => (
          <div
            key={image.id}
            className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer border border-border/50 hover:border-primary/50 transition-all duration-300 animate-scale-in"
            style={{ animationDelay: `${index * 0.05}s` }}
            onClick={() => onSelect(image)}
          >
            <img
              src={image.imageUrl}
              alt={image.prompt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <p className="text-xs text-foreground line-clamp-2 mb-2">
                {image.prompt}
              </p>
              <div className="flex gap-1">
                <Button
                  variant="glass"
                  size="sm"
                  className="flex-1 h-7 text-xs"
                  onClick={(e) => handleDownload(e, image.imageUrl)}
                >
                  <Download className="w-3 h-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 text-xs hover:text-destructive"
                  onClick={(e) => handleDelete(e, image.id)}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
