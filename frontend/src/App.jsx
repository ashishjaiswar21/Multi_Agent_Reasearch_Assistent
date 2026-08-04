import  { useState } from 'react';
import axios from 'axios';
import { Bot } from 'lucide-react';
import TopicInput from './components/TopicInput';
import Loader from './components/Loader';
import ReportPanel from './components/ReportPanel';
import CritiquePanel from './components/CritiquePanel';

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"
).replace(/\/+$/, "");

const App = () => {
  const [topic, setTopic] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [statusText, setStatusText] = useState("");
  
  const [report, setReport] = useState("");
  const [critique, setCritique] = useState("");
  const [isReportDone, setIsReportDone] = useState(false);

  const startResearch = async () => {
    // 1. Reset states for a new run
    setIsLoading(true);
    setReport("");
    setCritique("");
    setIsReportDone(false);

    // 2. Setup dynamic loading text
    const stages = [
      "Deploying Search Agent to scan live digital signals...",
      "Parser Agent extracting clean document matrices...",
      "Writer Chain formulating multi-point intelligence report..."
    ];
    let stageIdx = 0;
    setStatusText(stages[0]);
    
    const statusInterval = setInterval(() => {
      stageIdx++;
      if (stageIdx < stages.length) {
        setStatusText(stages[stageIdx]);
      }
    }, 4500);

    try {
      // --- STAGE 1: DRAFT THE REPORT ---
      const draftRes = await axios.post(`${API_BASE_URL}/api/draft`, { topic });
      setReport(draftRes.data.report);
      setIsReportDone(true); // Reveal the report and critique panel

      // --- STAGE 2: GET CRITIQUE ---
      setStatusText("Vetting final draft against Critic agent parameters...");
      
      const critiqueRes = await axios.post(`${API_BASE_URL}/api/critique`, {
        report: draftRes.data.report 
      });
      setCritique(critiqueRes.data.critique);

    } catch (error) {
      console.error(error);
      alert(error.response?.data?.detail || "Pipeline failed. Is your FastAPI server running?");
    } finally {
      clearInterval(statusInterval);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6">
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-10">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-200">
            <Bot className="w-10 h-10 text-white" />
          </div>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
          Agentic Research Studio
        </h1>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto">
          Orchestrating autonomous agents to synthesize raw web data into vetted analysis.
        </p>
      </div>

      {/* Components */}
      <TopicInput 
        topic={topic} 
        setTopic={setTopic} 
        onStart={startResearch} 
        isLoading={isLoading} 
      />
      
      <Loader 
        isVisible={isLoading && !isReportDone} 
        statusText={statusText} 
      />
      
      {isReportDone && <ReportPanel report={report} />}
      
      <CritiquePanel 
        critique={critique} 
        isReportDone={isReportDone} 
      />
    </div>
  );
};

export default App;
