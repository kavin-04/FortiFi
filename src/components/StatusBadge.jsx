import React from 'react';

function StatusBadge({ status }) {
  const styles = {
    Safe: "bg-green-600 text-white",
    Risky: "bg-yellow-400 text-black",
    Unsafe: "bg-red-600 text-white",
  };

  return (
    <div className={`mt-6 p-3 rounded text-center text-xl font-bold ${styles[status]}`}> {/* Increased padding and text size */}
      {status}
    </div>
  );
}

export default StatusBadge;