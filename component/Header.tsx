import Link from "next/link";

export default function Header() {
  return (
    <nav className="flex flex-row h-16 w-full justify-between relative z-1000 px-8 items-center">
      <div className="flex flex-row justify-center gap-4 items-center">
        <Link
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md transition-colors h-9 py-2 font-semibold text-sm line-clamp-4 leading-4 uppercase"
          href="/"
        >
          Skinstric
        </Link>
        <p className="text-[#1a1b1c]/60 uppercase font-semibold text-sm">[ Intro ]</p>
      </div>
      <button className="text-[10px] font-semibold bg-[#1a1b1c] text-[#fcfcfc] uppercase px-4 py-2">
        enter code
      </button>
    </nav>
  );
}
