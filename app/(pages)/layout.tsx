import BackButton from "@/component/layout/BackButton";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <BackButton />
    </>
  );
}
