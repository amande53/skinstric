import MenuDiamond from "@/component/design/MenuDiamond";
import DiamondButton from "@/component/design/DiamondButton";

const SelectPage = () => {
  return (
    <main className="flex flex-1 relative overflow-hidden justify-center items-center">
      <div className="grid grid-cols-2 gap-1.5 rotate-45">
        <MenuDiamond
          label="Demographics"
          href="/demographics"
        />
        <MenuDiamond label="Cosmetic Concerns" />
        <MenuDiamond label="Skin Type Details" />
        <MenuDiamond label="Weather" />
      </div>
      <p className="absolute top-29.5 left-8 text-sm leading-6 uppercase">
        A. I. has estimated the following. <br /> Fix estimated information if needed.
      </p>
      <div className="absolute bottom-9 right-8">
        <DiamondButton
          label="Get Summary"
          direction="right"
          href="/demographics"
        />
      </div>
    </main>
  );
};

export default SelectPage;
