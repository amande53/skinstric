import ScanOption from "../../../../component/ScanOption";
const ResultPage = () => {
  return (
    <main className="flex flex-1 relative overflow-hidden">
      <ScanOption
        label="to Scan Your Face "
        icon="/camera-icon.png"
        corner="top-right"
      />
      <ScanOption
        label="access Gallery "
        icon="/gallery-icon.png"
        corner="bottom-left"
      />
    </main>
  );
};

export default ResultPage;
