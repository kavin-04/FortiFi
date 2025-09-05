import React from 'react';

function LandingSection({ onRobotClick }) {
  return (
    <section className="text-center py-16 md:py-24">
      <div className="mb-10">
        <img
          src="/fortifi-logo.png"
          alt="FortiFi Logo"
          className="mx-auto w-100 h-100 mb-50"
        />
        
        <p className="text-4xl mt-4 font-mono uppercase tracking-wide">
          <span className="text-neon-green-500 animate-blink">Secure your </span>
          <span className="font-bold text-red-500">Public Wi-Fi </span>
          <span className="text-neon-white-500">with us</span>
        </p>
      </div>

      <div className="mt-12 mb-16 max-w-3xl mx-auto bg-transparent-panel p-6 rounded-lg shadow-lg">
        <h2 className="text-5xl font-bold text-white mb-6 font-mono tracking-wider">Your Guardian in the Digital Wild</h2>
        <p className="text-2xl text-security-light leading-relaxed font-mono">
          FortiFi protects your online presence by actively scanning public networks,
          identifying threats, and providing real-time security insights.
          Our AI-powered agent ensures your data remains private and your connection safe,
          wherever you roam.
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8 text-left text-2xl font-mono">
          <li className="flex items-center text-security-light">
            <svg className="w-8 h-8 text-accent mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.007 12.007 0 002 12c0 2.292.753 4.49 2.06 6.363 1.306 1.873 3.103 3.346 5.176 4.14C11.58 22.844 12 23 12 23s.42-.156.764-.297c2.073-.794 3.869-2.267 5.176-4.14C21.247 16.49 22 14.292 22 12a12.007 12.007 0 00-2.382-7.016z"></path></svg>
            Real-time Threat Detection
          </li>
          <li className="flex items-center text-security-light">
            <svg className="w-8 h-8 text-accent mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2v5l-3 3H8l-3-3V9a2 2 0 012-2h2m0 0h6m-6 0a2 2 0 11-4 0m4 0a2 2 0 10-4 0m-3 2v5m-3-3h2m0 0h6m-6 0a2 2 0 11-4 0m4 0a2 2 0 10-4 0"></path></svg>
            Privacy Protection
          </li>
          <li className="flex items-center text-security-light">
            <svg className="w-8 h-8 text-accent mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            Intuitive AI Assistant
          </li>
          <li className="flex items-center text-security-light">
            <svg className="w-8 h-8 text-accent mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.007 12.007 0 002 12c0 2.292.753 4.49 2.06 6.363 1.306 1.873 3.103 3.346 5.176 4.14C11.58 22.844 12 23 12 23s.42-.156.764-.297c2.073-.794 3.869-2.267 5.176-4.14C21.247 16.49 22 14.292 22 12a12.007 12.007 0 00-2.382-7.016z"></path></svg>
            Seamless User Experience
          </li>
        </ul>
      </div>

      <div className="mt-20">
        <p className="text-2xl text-security-muted mb-4">Ready to secure your connection?</p>
        <button
          onClick={onRobotClick}
          className="relative group p-6 rounded-full bg-accent hover:bg-opacity-90 transition-all duration-300 ease-in-out transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-accent focus:ring-opacity-70"
          aria-label="Activate AI Scanner"
        >
          <svg className="w-20 h-20 text-white group-hover:animate-pulse" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
          </svg>
          <span className="absolute -top-3 -right-3 bg-red-500 text-white text-base font-bold px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform group-hover:scale-110">Scan Me!</span>
        </button>
        <p className="text-2xl text-security-muted mt-4">Click the icon to chat with our AI</p>
      </div>
    </section>
  );
}

export default LandingSection;