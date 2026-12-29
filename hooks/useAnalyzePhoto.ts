import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { analyzeImage } from "@/lib/analyzeImage";

export function useAnalyzePhoto() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  // Start fresh if they come back to the page later
  useEffect(() => {
    return () => {
      setIsLoading(false);
    };
  }, []);

  async function analyzePhoto(photo: string) {
    setIsLoading(true);
    try {
      const analysis = await analyzeImage(photo.split(",")[1]);
      localStorage.setItem("analysis", JSON.stringify(analysis));
      alert("Image analyzed successfully!");
      router.push("/select");
    } catch {
      alert("Failed to analyze image. Please try again.");
      setIsLoading(false);
    }
  }

  return { analyzePhoto, isLoading };
}
