// import React from "react";
import ReactMarkdown from "react-markdown";
import DownloadButton from "./DownloadButton";
import { Scale } from "lucide-react";

const CritiquePanel = ({ critique, isReportDone }) => {
  if (!isReportDone) return null;

  return (
    <div className="w-full max-w-4xl mx-auto bg-slate-50 rounded-2xl shadow-md border border-slate-300 overflow-hidden mt-8 mb-12">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-6 py-4 border-b border-slate-300 bg-slate-100 gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-200 rounded-lg">
            <Scale className="w-5 h-5 text-purple-700" />
          </div>
          <h2 className="text-lg font-bold text-gray-800">Critic Review</h2>
        </div>
        <DownloadButton 
          targetId="critiqueBox" 
          filename="AI_Critique_Report.pdf" 
          label="Download PDF" 
          isVisible={!!critique} 
        />
      </div>

      {/* Content Section */}
      <div id="critiqueBox" className="p-6 md:p-8 text-gray-800 min-h-37.5">
        {critique ? (
          <div className="prose max-w-none">
            <ReactMarkdown>{critique}</ReactMarkdown>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-3 text-purple-600 py-10 font-medium animate-pulse">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-purple-500"></span>
            </span>
            Critic Agent is actively vetting this draft...
          </div>
        )}
      </div>
    </div>
  );
};

export default CritiquePanel;