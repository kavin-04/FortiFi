import React from 'react';

function Header() {
  return (
    <header className="bg-security-panel p-4 shadow-md flex justify-between items-center">
      <img
        src="/fortifi-logo.png"
        alt="FortiFi Logo"
        className="w-50 h-20 mb-30"
      />
      <span className="text-xl text-security-muted">Smart Public Wi-Fi Protector</span>
    </header>
  );
}

export default Header;