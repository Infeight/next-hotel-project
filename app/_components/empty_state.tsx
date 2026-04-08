import { Inbox } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  message?: string;
  compact?: boolean;
}

export default function EmptyState({
  title = "Nothing here yet",
  message = "There's no data to display right now.",
  compact = false,
}: EmptyStateProps) {
  return (
    <div
      className={`rounded-3xl bg-white shadow-sm text-center ${
        compact ? "p-6" : "p-10"
      }`}
    >
      <div className="flex justify-center mb-3">
        <div className="bg-gray-100 p-3 rounded-full">
          <Inbox className="text-gray-400" size={compact ? 20 : 28} />
        </div>
      </div>

      <h3
        className={`font-semibold text-gray-700 ${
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
    </div>
  );
}
