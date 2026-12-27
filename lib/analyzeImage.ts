export async function analyzeImage(base64: string) {
  const response = await fetch(
    "https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseTwo",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image: base64 }),
    }
  );
  if (!response.ok) throw new Error("Request failed");
  const result = await response.json();
  return result.data;
}
