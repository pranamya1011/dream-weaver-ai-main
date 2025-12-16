import { useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import type { GeneratedImageData } from "@/components/ImageGallery";

export function useImageGeneration() {
  const [isLoading, setIsLoading] = useState(false);
  const [currentImage, setCurrentImage] = useState<GeneratedImageData | null>(null);
  const [gallery, setGallery] = useState<GeneratedImageData[]>([]);

  const generateImage = useCallback(async (prompt: string) => {
    setIsLoading(true);
    setCurrentImage(null);

    try {
      const { data, error } = await supabase.functions.invoke("generate-image", {
        body: { prompt },
      });

      if (error) {
        throw error;
      }

      if (data.error) {
        throw new Error(data.error);
      }

      const newImage: GeneratedImageData = {
        id: crypto.randomUUID(),
        imageUrl: data.imageUrl,
        prompt,
        createdAt: new Date(),
      };

      setCurrentImage(newImage);
      setGallery((prev) => [newImage, ...prev]);
      toast.success("Image generated successfully!");
    } catch (error) {
      console.error("Error generating image:", error);
      const message = error instanceof Error ? error.message : "Failed to generate image";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const deleteImage = useCallback((id: string) => {
    setGallery((prev) => prev.filter((img) => img.id !== id));
    if (currentImage?.id === id) {
      setCurrentImage(null);
    }
  }, [currentImage]);

  const selectImage = useCallback((image: GeneratedImageData) => {
    setCurrentImage(image);
  }, []);

  const clearCurrent = useCallback(() => {
    setCurrentImage(null);
  }, []);

  return {
    isLoading,
    currentImage,
    gallery,
    generateImage,
    deleteImage,
    selectImage,
    clearCurrent,
  };
}
