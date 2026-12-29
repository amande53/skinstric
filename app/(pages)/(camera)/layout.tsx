export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex flex-1 relative overflow-hidden justify-center items-center">
      {children}
    </main>
  );
}
