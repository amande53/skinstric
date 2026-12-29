import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { analyzeImage } from "@/lib/analyzeImage";

export function useAnalyzePhoto() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Start fresh if they come back to the page later
  useEffect(() => {
    return () => {
      setIsLoading(false);
      setError("");
    };
  }, []);

  async function analyzePhoto(photo: string) {
    setError("");
    setIsLoading(true);
    try {
      const analysis = await analyzeImage(photo.split(",")[1]);
      localStorage.setItem("analysis", JSON.stringify(analysis));
      router.push("/select");
    } catch {
      setError("Something went wrong. Please try another photo.");
      setIsLoading(false);
    }
  }

  return { analyzePhoto, isLoading, error, clearError: () => setError("") };
}
