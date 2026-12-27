import ForwardButton from "@/component/layout/ForwardButton";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ForwardButton />
    </>
  );
}
