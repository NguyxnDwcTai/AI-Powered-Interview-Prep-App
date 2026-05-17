import React from 'react';

const SpinnerLoader = ({ message = "" }) => {
  return (
    <span className="inline-flex items-center gap-2">
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ animation: "spin 0.8s linear infinite" }}
      >
        {/* Track */}
        <circle
          cx="9"
          cy="9"
          r="7"
          stroke="currentColor"
          strokeOpacity="0.2"
          strokeWidth="2.5"
        />
        {/* Arc */}
        <path
          d="M9 2 A7 7 0 0 1 16 9"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      {message && <span>{message}</span>}

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </span>
  );
};

export default SpinnerLoader;