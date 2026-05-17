import React from "react";

// Reusable shimmer bar
const Bar = ({ width = "w-full", height = "h-3", className = "" }) => (
  <div
    className={`${width} ${height} ${className} rounded-md bg-gray-200 relative overflow-hidden`}
  >
    <div className="skeleton-shimmer absolute inset-0" />
  </div>
);

const SkeletonLoader = ({ count = 1 }) => {
  return (
    <>
      <style>{`
        @keyframes shimmer {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .skeleton-shimmer {
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(255, 255, 255, 0.65) 50%,
            transparent 100%
          );
          animation: shimmer 1.4s ease-in-out infinite;
        }
      `}</style>

      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`w-full ${i > 0 ? "mt-8" : ""}`}>

          {/* Title */}
          <Bar width="w-2/3" height="h-5" className="mb-5" />

          {/* Paragraph lines */}
          <div className="space-y-2 mb-6">
            <Bar width="w-full" />
            <Bar width="w-[95%]" />
            <Bar width="w-[88%]" />
            <Bar width="w-3/4" />
          </div>

          {/* Sub-heading */}
          <Bar width="w-1/3" height="h-4" className="mb-3" />

          {/* Bullet list */}
          <div className="space-y-3 mb-6">
            {[85, 92, 78, 88].map((w, j) => (
              <div key={j} className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-gray-200 flex-shrink-0 relative overflow-hidden">
                  <div className="skeleton-shimmer absolute inset-0" />
                </div>
                <Bar width={`w-[${w}%]`} />
              </div>
            ))}
          </div>

          {/* Code block placeholder */}
          <div className="rounded-lg border border-gray-200 overflow-hidden mb-6">
            {/* Code block header */}
            <div className="flex items-center justify-between px-4 py-2 bg-gray-100 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-gray-200 relative overflow-hidden">
                  <div className="skeleton-shimmer absolute inset-0" />
                </div>
                <Bar width="w-14" height="h-2.5" />
              </div>
              <div className="w-4 h-4 rounded bg-gray-200 relative overflow-hidden">
                <div className="skeleton-shimmer absolute inset-0" />
              </div>
            </div>
            {/* Code lines */}
            <div className="bg-gray-50 px-4 py-4 space-y-2.5">
              <Bar width="w-[60%]" height="h-2.5" />
              <Bar width="w-[80%]" height="h-2.5" />
              <Bar width="w-[50%]" height="h-2.5" />
              <Bar width="w-[70%]" height="h-2.5" />
              <Bar width="w-[45%]" height="h-2.5" />
            </div>
          </div>

          {/* Second paragraph */}
          <div className="space-y-2">
            <Bar width="w-full" />
            <Bar width="w-[90%]" />
            <Bar width="w-2/3" />
          </div>
        </div>
      ))}
    </>
  );
};

export default SkeletonLoader;