import React from 'react';
import ChatConsole from './ChatConsole';
import AnalyzerDashboard from './AnalyzerDashboard';

function AISpace({ setAnalysisStatus, setAnalysisLog, analysisLog, analysisStatus, setIsTimerRunning, onAnalysisComplete }) {
  return (
    <div className="flex flex-col gap-10 w-full min-h-[1000px]">
      <div className="flex-1">
        <h3 className="text-2xl font-bold mb-4 text-accent text-center">AI Chat</h3>
        <ChatConsole />
      </div>

      <div className="flex-1">
        <h3 className="text-2xl font-bold mb-4 text-accent text-center">Quick Scan</h3>
        <p className="text-xl text-security-muted mb-4 text-center">
          Directly analyze a URL or IP for a quick security report.
        </p>
        <AnalyzerDashboard
          setAnalysisStatus={setAnalysisStatus}
          setAnalysisLog={setAnalysisLog}
          analysisLog={analysisLog}
          analysisStatus={analysisStatus}
          setIsTimerRunning={setIsTimerRunning}
          onAnalysisComplete={onAnalysisComplete}
        />
      </div>
    </div>
  );
}

export default AISpace;