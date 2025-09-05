import React from 'react';

function ChatConsole() {
  return (
    <div className="bg-transparent-panel rounded-lg shadow-lg overflow-hidden">
      <iframe
        src="https://ainnovate.beakops.com"
        title="FortiFi AI Agent"
        className="w-full h-[1000px] border border-security-muted" // Adjusted for max height
      />
    </div>
  );
}

export default ChatConsole;