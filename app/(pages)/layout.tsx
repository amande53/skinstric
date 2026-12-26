import BackButton from "@/component/BackButton";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <BackButton />
    </>
  );
}
