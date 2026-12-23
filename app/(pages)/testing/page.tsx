import DiamondButton from "@/component/DiamondButton";

const TestingPage = () => {
  return (
    <main className="flex flex-1  justify-center items-center relative overflow-hidden">
      <h1 className="absolute top-5.5 left-8 uppercase font-semibold text-base leading-6 tracking-[-2%]">
        To start analysis
      </h1>
      <div className="absolute bottom-10 left-8">
        <DiamondButton
          direction="left"
          label="Back"
          href="/"
        />
      </div>
      <form className="flex flex-col items-center">
        <p className="uppercase  opacity-40 text-sm leading-6 h-6">Click to type</p>
        <input
          type="text"
          placeholder="Introduce Yourself"
          className="text-[60px] placeholder-[#1a1b1c] text-center tracking-[-7%] leading-16 border-b w-110 outline-none"
        />
      </form>
    </main>
  );
};

export default TestingPage;
