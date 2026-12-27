export default function LoadingDots() {
  return (
    <div className="flex gap-4 py-8">
      <div className="size-2 rounded-full bg-foreground opacity-30 animate-[bounce_1s_infinite_0ms]" />
      <div className="size-2 rounded-full bg-foreground opacity-30 animate-[bounce_1s_infinite_250ms]" />
      <div className="size-2 rounded-full bg-foreground opacity-30 animate-[bounce_1s_infinite_500ms]" />
    </div>
  );
}
