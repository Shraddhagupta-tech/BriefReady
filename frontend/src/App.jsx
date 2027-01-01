import { useState } from "react";
import Home from "./pages/Home";
import Sidebar from "./components/Sidebar";
import Analysis from "./components/Analysis";
import { analyzeProject } from "./services/api";
export default function App() {
  const [activePage, setActivePage] = useState("home");
  const [clientText, setClientText] = useState("");
  const [analysisData, setAnalysisData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const handleReset = () => {
    setClientText("");
    setAnalysisData(null);
    setActivePage("home");
    setError("");
    setLoading(false);
  };
  const handleAnalyze = async () => {
    if (!clientText.trim()) return;

    try {
      setLoading(true);
      setError("");

      const data = await analyzeProject(clientText);

      setAnalysisData(data);
      setActivePage("analysis");
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#FAFAFA] text-slate-900">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        analysisData={analysisData}
      />

      <main className="flex-1 min-w-0">
        {activePage === "home" ? (
          <Home
            clientText={clientText}
            setClientText={setClientText}
            onAnalyze={handleAnalyze}
            onReset={handleReset}
            loading={loading}
            error={error}
          />
        ) : (
          <Analysis
            analysisData={analysisData}
            clientText={clientText}
            activePage={activePage}
            setActivePage={setActivePage}
          />
        )}
      </main>
    </div>
  );
}
