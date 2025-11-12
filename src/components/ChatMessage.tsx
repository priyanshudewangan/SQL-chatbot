import { Bot, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
  sqlQuery?: string;
  queryResult?: any[];
  timestamp?: string;
}

export const ChatMessage = ({
  role,
  content,
  sqlQuery,
  queryResult,
  timestamp,
}: ChatMessageProps) => {
  const isUser = role === "user";

  return (
    <div
      className={cn(
        "flex gap-3 mb-4 animate-slide-up",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      {!isUser && (
        <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0 shadow-glow">
          <Bot className="h-5 w-5 text-white" />
        </div>
      )}

      <div
        className={cn(
          "max-w-[70%] rounded-2xl p-4",
          isUser 
            ? "bg-[hsl(var(--user-bubble))] text-[hsl(var(--foreground))] border border-border/30" 
            : "bg-[hsl(var(--ai-bubble))] border border-border/30"
        )}
      >
        <div className="space-y-3">
          <p className="text-sm leading-relaxed">{content}</p>

          {sqlQuery && (
            <div className="mt-3 p-3 rounded-lg bg-muted/30 border border-border/50">
              <p className="text-xs font-semibold mb-2 text-muted-foreground">
                Generated SQL:
              </p>
              <code className="text-xs font-mono block overflow-x-auto">
                {sqlQuery}
              </code>
            </div>
          )}

          {queryResult && queryResult.length > 0 && (
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-xs border border-border/50 rounded-lg overflow-hidden">
                <thead className="bg-muted/30">
                  <tr>
                    {Object.keys(queryResult[0]).map((key) => (
                      <th
                        key={key}
                        className="px-3 py-2 text-left font-semibold border-b border-border/50"
                      >
                        {key}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {queryResult.map((row, idx) => (
                    <tr key={idx} className="hover:bg-muted/20 transition-colors">
                      {Object.values(row).map((val: any, i) => (
                        <td key={i} className="px-3 py-2 border-b border-border/30">
                          {String(val)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {timestamp && (
            <p className="text-[10px] text-muted-foreground mt-2">{timestamp}</p>
          )}
        </div>
      </div>

      {isUser && (
        <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
          <User className="h-5 w-5 text-white" />
        </div>
      )}
    </div>
  );
};
