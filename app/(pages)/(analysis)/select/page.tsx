import MenuDiamond from "@/component/design/MenuDiamond";

const SelectPage = () => {
  return (
    <main className="flex flex-1 relative overflow-hidden justify-center items-center max-md:[@media(max-height:700px)]:pt-14 md:pb-17.5 lg:pb-0">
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
    </main>
  );
};

export default SelectPage;
