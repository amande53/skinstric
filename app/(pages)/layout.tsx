import BackButton from "@/component/layout/BackButton";
import PageTitle from "@/component/layout/PageTitle";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageTitle />
      {children}
      <BackButton />
    </>
  );
}
