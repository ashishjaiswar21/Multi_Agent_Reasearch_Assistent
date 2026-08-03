// import React from "react";
import { Loader2 } from "lucide-react";

const Loader = ({ isVisible, statusText }) => {
  if (!isVisible) return null;

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col items-center justify-center p-10 bg-blue-50/50 rounded-2xl border border-blue-100 mt-6 shadow-sm">
      <Loader2 className="w-10 h-10 text-blue-600 animate-spin mb-4" />
      <h3 className="text-lg font-semibold text-gray-800">Agents are working</h3>
      <p className="text-gray-500 mt-2 text-center text-sm">{statusText}</p>
    </div>
  );
};

export default Loader;