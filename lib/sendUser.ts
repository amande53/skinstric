export async function sendUser(name: string, location: string) {
  const response = await fetch(
    "https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseOne",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim(), location: location.trim() }),
    }
  );
  if (!response.ok) throw new Error("Request failed");
}
