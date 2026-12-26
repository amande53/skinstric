import MenuDiamond from "@/component/design/MenuDiamond";
import DiamondButton from "@/component/design/DiamondButton";

const SelectPage = () => {
  return (
    <main className="flex flex-1 relative overflow-hidden justify-center items-center">
      <div className="grid grid-cols-2 gap-1.5 rotate-45">
        <MenuDiamond
          label="Demographics"
          href="/demographics"
          outline={602}
        />
        <MenuDiamond
          label="Cosmetic Concerns"
          outline={682}
        />
        <MenuDiamond
          label="Skin Type Details"
          outline={682}
        />
        <MenuDiamond
          label="Weather"
          outline={762}
        />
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
