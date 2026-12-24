import ScanOption from "../../../../component/ScanOption";
const ResultPage = () => {
  return (
    <main className="flex flex-1 relative overflow-hidden">
      <ScanOption
        label="camera"
        icon="/camera-icon.png"
      />
      <ScanOption
        label="gallery"
        icon="/gallery-icon.png"
      />
    </main>
  );
};

export default ResultPage;
