import React from 'react';

function CreditsSection() {
  return (
    <section className="w-full py-16 text-center text-security-muted text-lg border-t border-security-muted border-opacity-20 mt-24 bg-security-panel-transparent p-6 rounded-lg shadow-lg">
      <div className="flex flex-col items-center justify-center mb-6">
        {/* Photo Frame replicating a Wi-Fi logo */}
        <div className="wifi-logo-frame relative mb-4">
          <img 
            src="/photo.jpg" 
            alt="Kavin C" 
            className="rounded-full w-24 h-24 object-cover z-10 relative"
          />
        </div>
        <p className="text-xl">This agent is created by KAVIN C, an IT Undergraduate From Saranathan College of Engineering, Trichy.</p>
        <a 
          href="https://www.linkedin.com/in/kavin040405" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-accent hover:underline mt-2 text-xl"
        >
          linkedin.com/in/kavin040405
        </a>
      </div>

      <p className="mt-6">&copy; {new Date().getFullYear()} FortiFi AI Agent. All rights reserved.</p>
      <p>Powered by iLink Digital Systems Trichy.</p>
      <p className="mt-2">Made with Beak AIOps for a safer internet.</p>
    </section>
  );
}

export default CreditsSection;