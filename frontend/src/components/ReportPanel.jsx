// import ReactMarkdown from "react-markdown";
// import DownloadButton from "./DownloadButton";
// import { FileText } from "lucide-react";

// const ReportPanel = ({ report }) => {
//   return (
//     <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden mt-8">
//       <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50 gap-4">
//         <div className="flex items-center gap-3">
//           <div className="p-2 bg-blue-100 rounded-lg">
//             <FileText className="w-5 h-5 text-blue-600" />
//           </div>
//           <h2 className="text-lg font-bold text-gray-800">Synthesized Intelligence Report</h2>
//         </div>
        
//         {/* We pass the string "reportBox" as the targetId */}
//         <DownloadButton 
//           targetId="reportBox" 
//           filename="AI_Research_Report.pdf" 
//           label="Download PDF" 
//           isVisible={!!report} 
//         />
//       </div>
      
//       {/* This is the actual div we are giving the ID to */}
//       <div id="reportBox" className="p-6 md:p-8 bg-white text-gray-800 min-h-50">
//         {report ? (
//           <div className="prose max-w-none">
//             <ReactMarkdown>{report}</ReactMarkdown>
//           </div>
//         ) : (
//           <div className="flex items-center justify-center h-full">
//             <p className="text-gray-400 italic">No analysis compiled yet.</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ReportPanel;

import ReactMarkdown from "react-markdown";
import DownloadButton from "./DownloadButton";
import { FileText } from "lucide-react";

const ReportPanel = ({ report }) => {
  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden mt-8">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50 gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <FileText className="w-5 h-5 text-blue-600" />
          </div>
          <h2 className="text-lg font-bold text-gray-800">Synthesized Intelligence Report</h2>
        </div>
        
        <DownloadButton 
          targetId="reportBox" 
          filename="AI_Research_Report.pdf" 
          label="Download PDF" 
          isVisible={!!report} 
        />
      </div>
      
      {/* Formatted Markdown Content Section */}
      <div id="reportBox" className="p-6 md:p-8 bg-white text-gray-800 min-h-[200px]">
        {report ? (
          <ReactMarkdown
            components={{
              h1: ({ children }) => <h1 className="text-2xl font-bold text-gray-900 mt-6 mb-3 border-b pb-2">{children}</h1>,
              h2: ({ children }) => <h2 className="text-xl font-bold text-gray-800 mt-5 mb-2">{children}</h2>,
              h3: ({ children }) => <h3 className="text-lg font-semibold text-gray-800 mt-4 mb-2">{children}</h3>,
              p: ({ children }) => <p className="text-gray-700 leading-relaxed mb-4 text-base">{children}</p>,
              ul: ({ children }) => <ul className="list-disc list-inside space-y-1 mb-4 text-gray-700 pl-2">{children}</ul>,
              ol: ({ children }) => <ol className="list-decimal list-inside space-y-1 mb-4 text-gray-700 pl-2">{children}</ol>,
              li: ({ children }) => <li className="mb-1">{children}</li>,
              strong: ({ children }) => <strong className="font-semibold text-gray-900">{children}</strong>
            }}
          >
            {report}
          </ReactMarkdown>
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-400 italic">No analysis compiled yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportPanel;