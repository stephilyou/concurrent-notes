import { SummaryInfo } from "@/types/summary";

interface NoteCardProps {
  content: string;
  color?: string;
  date?: string;
  summary?: SummaryInfo;
  onClick?: () => void;
}

export function NoteCard({
  content,
  color = "#FCA5A5",
  date,
  summary,
  onClick,
}: NoteCardProps) {
  return (
    <article
      onClick={onClick}
      className="p-6 rounded-2xl shadow-sm min-h-[200px] flex flex-col justify-between cursor-pointer transition-transform hover:scale-105"
      style={{ backgroundColor: color }}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      <p className="text-gray-800 text-sm leading-relaxed whitespace-pre-wrap">
        {content}
      </p>

      <div>
        {date && (
          <time
            className="text-xs text-gray-600 mt-4 block"
            dateTime={new Date(date).toISOString()}
          >
            {date}
          </time>
        )}

        {summary && (
          <div className="mt-3 pt-3 border-t border-black/10">
            {summary.status === "PROCESSING" && (
              <div
                className="space-y-2"
                aria-label="Generating summary..."
                aria-busy="true"
              >
                <p className="text-xs text-gray-600">Generating summary…</p>
                <div className="space-y-1.5">
                  <div className="h-2.5 bg-black/20 rounded animate-pulse w-full" />
                  <div className="h-2.5 bg-black/20 rounded animate-pulse w-4/5" />
                  <div className="h-2.5 bg-black/20 rounded animate-pulse w-3/4" />
                </div>
              </div>
            )}
            {summary.status === "COMPLETED" && summary.text && (
              <p className="text-xs text-gray-700 italic leading-relaxed">
                {summary.text}
              </p>
            )}
            {summary.status === "FAILED" && (
              <p className="text-xs text-gray-500">
                Summary could not be generated
              </p>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
