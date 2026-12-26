import ForwardButton from "@/component/layout/ForwardButton";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <h1 className="absolute top-21.5 left-8 uppercase font-semibold text-base leading-6 tracking-[-2%]">
        A. I. Analysis
      </h1>
      {children}
      <ForwardButton />
    </>
  );
}
