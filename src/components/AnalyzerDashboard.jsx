import React, { useState } from 'react';
import StatusBadge from './StatusBadge';
import ActivityLog from './ActivityLog';
import { fallbackUrlAnalysis, fallbackIpRep } from '../services/fallback';
import { callUrlAnalyzer1, callIpReputation } from '../services/skills';

function AnalyzerDashboard({ setAnalysisStatus, setAnalysisLog, analysisLog, analysisStatus, setIsTimerRunning, onAnalysisComplete }) {
  const [ssid, setSsid] = useState('');
  const [url, setUrl] = useState('');
  const [ip, setIp] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    setAnalysisLog([{ message: "Starting analysis..." }]);
    setIsTimerRunning(true); // Start the timer

    let status = "Safe";

    try {
      if (url) {
        setAnalysisLog(prev => [...prev, { message: "Analyzing URL with fallback service...", type: "info" }]);
        const urlAnalysis = await fallbackUrlAnalysis(url);
        const urlAnalysisScore = urlAnalysis.riskScore;

        if (urlAnalysisScore > 50) {
          status = "Unsafe";
        } else if (urlAnalysisScore > 0 && urlAnalysisScore < 25) {
          status = "Risky";
        }

        setAnalysisLog(prev => [...prev, { message: `URL analysis complete. Risk score: ${urlAnalysisScore}`, type: status.toLowerCase() }]);
        
        // Placeholder for real service call
        setAnalysisLog(prev => [...prev, { message: "Calling BEAK AI Studio URL Analyzer...", type: "info" }]);
        const beakResult = await callUrlAnalyzer1(url);
        setAnalysisLog(prev => [...prev, { message: `BEAK AI result: ${beakResult.result}`, type: "info" }]);

      } else if (ip) {
        setAnalysisLog(prev => [...prev, { message: "Analyzing IP with fallback service...", type: "info" }]);
        const ipAnalysis = await fallbackIpRep(ip);
        const ipAbuseScore = ipAnalysis.abuseScore;
        
        if (ipAbuseScore > 15) {
          status = "Unsafe";
        } else if (ipAbuseScore > 0) {
          status = "Risky";
        }

        setAnalysisLog(prev => [...prev, { message: `IP reputation complete. Abuse score: ${ipAbuseScore}`, type: status.toLowerCase() }]);

        // Placeholder for real service call
        setAnalysisLog(prev => [...prev, { message: "Calling BEAK AI Studio IP Reputation service...", type: "info" }]);
        const beakResult = await callIpReputation(ip);
        setAnalysisLog(prev => [...prev, { message: `BEAK AI result: ${beakResult.result}`, type: "info" }]);

      } else {
        setAnalysisLog(prev => [...prev, { message: "No input provided. Analysis not started.", type: "warning" }]);
      }

    } catch (error) {
      status = "Unsafe";
      setAnalysisLog(prev => [...prev, { message: `Analysis failed: ${error.message}`, type: "error" }]);
    }

    setAnalysisStatus(status);
    setLoading(false);
    onAnalysisComplete(); // Stop the timer when analysis is complete
  };

  return (
    <div className="bg-transparent-panel rounded-lg p-6 shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Wi-Fi Analyzer</h2>
      <div className="space-y-4">
        <input 
          type="text" 
          placeholder="Enter SSID" 
          value={ssid}
          onChange={(e) => setSsid(e.target.value)}
          className="w-full p-3 rounded bg-security-dark border border-security-muted text-lg"
        />
        <input 
          type="text" 
          placeholder="Enter Captive Portal URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full p-3 rounded bg-security-dark border border-security-muted text-lg"
        />
        <input 
          type="text" 
          placeholder="Enter Gateway IP" 
          value={ip}
          onChange={(e) => setIp(e.target.value)}
          className="w-full p-3 rounded bg-security-dark border border-security-muted text-lg"
        />
        <button 
          className={`btn-accent w-full p-3 rounded text-xl ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          onClick={handleAnalyze}
          disabled={loading}
        >
          {loading ? 'Analyzing...' : 'Analyze'}
        </button>
      </div>
      <StatusBadge status={analysisStatus} />
      <ActivityLog log={analysisLog} />
    </div>
  );
}

export default AnalyzerDashboard;
