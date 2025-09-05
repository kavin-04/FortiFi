import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LandingSection from '../components/LandingSection';
import CreditsSection from '../components/CreditsSection';
import AISpace from '../components/AISpace';
import NeonClock from '../components/NeonClock';

function FortiFiApp() {
  const [showAISpace, setShowAISpace] = useState(false);
  const [analysisStatus, setAnalysisStatus] = useState("Safe");
  const [analysisLog, setAnalysisLog] = useState([
    { message: "System initialized. Ready for analysis." },
  ]);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  const handleRobotClick = () => {
    setShowAISpace(true);
    setIsTimerRunning(true);
    setTimeout(() => {
      document.getElementById('ai-space')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleAnalysisComplete = () => {
    setIsTimerRunning(false);
  };

  return (
    <div className="relative min-h-screen font-sans overflow-hidden">
      {/* Video Background Container */}
      <video
        className="absolute inset-0 z-0 w-full h-full object-cover opacity-20"
        autoPlay
        loop
        muted
      >
        <source src="/cyber-background.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      <Header />

      <main className="relative z-10 flex flex-col items-center py-8 px-4 md:px-8 max-w-5xl mx-auto overflow-y-auto scroll-smooth">
        <LandingSection onRobotClick={handleRobotClick} />
        
        {/* Neon Clock Timer */}
        <div className={`mt-8 ${isTimerRunning ? 'opacity-100' : 'opacity-0'}`}>
          <NeonClock 
            durationInSeconds={180} // Set the duration of the timer
            isRunning={isTimerRunning}
            onComplete={handleAnalysisComplete}
          />
        </div>

        {showAISpace && (
          <section id="ai-space" className="w-full mt-12 mb-8 p-6 bg-transparent-panel rounded-lg shadow-lg">
            <h2 className="text-4xl font-bold text-center text-accent mb-6">FortiFi AI Agent</h2>
            <p className="text-xl text-center text-security-muted mb-8">
              Chat with our AI to validate your privacy and security when using public Wi-Fi.
              <br/>
              <em>"Depiction is not Endorsement"</em>
            </p>
            <AISpace 
              setAnalysisStatus={setAnalysisStatus}
              setAnalysisLog={setAnalysisLog}
              analysisLog={analysisLog}
              analysisStatus={analysisStatus}
              setIsTimerRunning={setIsTimerRunning} // Pass the state setter to the child
              onAnalysisComplete={handleAnalysisComplete}
            />
          </section>
        )}

        <CreditsSection />
      </main>

      <Footer />
    </div>
  );
}

export default FortiFiApp;