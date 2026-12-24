import BackButton from "../../../component/BackButton";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <h1 className="absolute top-21.5 left-8 uppercase font-semibold text-base leading-6 tracking-[-2%]">
        To start analysis
      </h1>
      {children}
      <BackButton />
    </>
  );
}
