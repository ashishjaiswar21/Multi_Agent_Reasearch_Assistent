// import React from "react";
import { Sparkles, Search } from "lucide-react";

const TopicInput = ({ topic, setTopic, onStart, isLoading }) => {
  return (
    <div className="w-full max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
      <label className="block text-sm font-semibold text-gray-700 mb-3">
        Enter Research Topic
      </label>
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="e.g., Impact of AI on the Healthcare Industry"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            disabled={isLoading}
            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-gray-800"
          />
        </div>
        <button
          onClick={onStart}
          disabled={isLoading || !topic.trim()}
          className="flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors font-medium shadow-sm"
        >
          {isLoading ? (
            <>
              <Sparkles className="w-5 h-5 animate-pulse" />
              Running...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Launch Agents
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default TopicInput;