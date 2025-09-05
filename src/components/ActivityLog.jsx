import React from 'react';

function ActivityLog({ log }) {
  const getMessageStyle = (type) => {
    switch (type) {
      case 'info':
        return 'text-blue-400';
      case 'warning':
        return 'text-yellow-400';
      case 'error':
        return 'text-red-400';
      case 'unsafe':
        return 'text-red-400';
      case 'risky':
        return 'text-yellow-400';
      default:
        return 'text-security-muted';
    }
  };

  return (
    <div className="mt-6 border border-security-muted rounded p-3 h-48 overflow-y-auto font-mono text-base bg-security-dark"> {/* Increased height, padding, and text size */}
      {log.map((entry, index) => (
        <p key={index} className={getMessageStyle(entry.type)}>
          {entry.message}
        </p>
      ))}
    </div>
  );
}

export default ActivityLog;