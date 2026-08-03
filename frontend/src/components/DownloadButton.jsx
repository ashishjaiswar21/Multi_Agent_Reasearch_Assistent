import html2pdf from "html2pdf.js";
import { Download } from "lucide-react";

const DownloadButton = ({ targetId, filename, label, isVisible }) => {
  if (!isVisible) return null;

  const handleDownload = async () => {
    try {
      const element = document.getElementById(targetId);
      
      if (!element) {
        alert("Could not find the report element to export.");
        return;
      }

      const options = {
        margin: 0.5,
        filename: filename,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
      };

      const pdfExporter = html2pdf.default || html2pdf;
      await pdfExporter().set(options).from(element).save();

    } catch (error) {
      console.error("PDF Export failed:", error);
      alert(`Download failed: ${error.message}`);
    }
  };

  return (
    <button 
      onClick={handleDownload}
      className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 border border-green-200 rounded-lg hover:bg-green-100 transition-colors text-sm font-medium cursor-pointer shadow-sm"
    >
      <Download className="w-4 h-4" />
      {label}
    </button>
  );
};

export default DownloadButton;