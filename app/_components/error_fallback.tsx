"use client";

import { AlertTriangle, RefreshCw } from "lucide-react";

interface ErrorFallbackProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  compact?: boolean;
}

export default function ErrorFallback({
  title = "Something went wrong",
  message = "We couldn't load the data. Please try again later.",
  onRetry,
  compact = false,
}: ErrorFallbackProps) {
  return (
    <div
      className={`rounded-3xl bg-white shadow-sm text-center ${
        compact ? "p-6" : "p-10"
      }`}
    >
      <div className="flex justify-center mb-3">
        <div className="bg-red-50 p-3 rounded-full">
          <AlertTriangle className="text-red-400" size={compact ? 20 : 28} />
        </div>
      </div>

      <h3
        className={`font-semibold text-gray-800 ${
          compact ? "text-sm" : "text-lg"
        } mb-1`}
      >
        {title}
      </h3>

      <p
        className={`text-gray-500 ${compact ? "text-xs" : "text-sm"} max-w-md mx-auto`}
      >
        {message}
      </p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm px-5 py-2 rounded-full transition-colors"
        >
          <RefreshCw size={14} />
          Try Again
        </button>
      )}
    </div>
  );
}
