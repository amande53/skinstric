import Link from "next/link";

export default function NoData() {
  return (
    <main className="flex flex-1 flex-col relative justify-center items-center gap-4 px-8 text-center">
      <p className="text-xl">No analysis data found. Please upload an image first.</p>
      <Link
        href="/result"
        className="px-6 py-2 bg-foreground text-background rounded hover:bg-gray-800"
      >
        Go to Upload Page or take a Picture with your device
      </Link>
    </main>
  );
}
