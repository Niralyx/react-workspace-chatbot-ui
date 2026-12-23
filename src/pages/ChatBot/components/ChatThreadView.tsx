import {
  Check,
  Copy,
  Paperclip,
  Pencil,
  RotateCcw,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { useState } from "react";
import { SparkMarkIcon } from "../../../components/common/SparkMarkIcon";
import type { ChatMessage } from "../../../types/chat.types";
import { cn } from "../../../utils/helpers";

interface ChatThreadViewProps {
  messages: ChatMessage[];
  isGenerating: boolean;
  onRegenerate: (assistantMessageId: string) => void;
  onFeedback: (messageId: string, value: "up" | "down") => void;
  onEditUserMessage: (messageId: string, nextContent: string) => void;
  onSelectFollowUp: (prompt: string) => void;
}

export function ChatThreadView({
  messages,
  isGenerating,
  onRegenerate,
  onFeedback,
  onEditUserMessage,
  onSelectFollowUp,
}: ChatThreadViewProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState("");

  const handleCopy = (id: string, text: string) => {
    void navigator.clipboard?.writeText(text);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1600);
  };

  const lastAssistantId = [...messages]
    .reverse()
    .find((m) => m.role === "assistant")?.id;

  return (
    <div className="mx-auto w-full max-w-[700px] space-y-6 px-4 py-6">
      {messages.map((msg) =>
        msg.role === "user" ? (
          <div key={msg.id} className="group flex justify-end gap-2">
            {editingId === msg.id ? (
              <div className="w-full max-w-[85%] space-y-2 rounded-md border border-border-default bg-white p-3">
                <textarea
                  rows={2}
                  value={editDraft}
                  onChange={(e) => setEditDraft(e.target.value)}
                  autoFocus
                  className="w-full rounded-md border border-border-default bg-bg-app px-2.5 py-2 text-[13px] text-text-primary focus:border-border-strong focus:outline-none"
                />
                <div className="flex justify-end gap-1.5">
                  <button
                    type="button"
                    onClick={() => setEditingId(null)}
                    className="h-7 rounded-md border border-border-default bg-white px-2.5 text-[12px] text-text-secondary hover:bg-bg-subtle"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const trimmed = editDraft.trim();
                      if (trimmed) {
                        onEditUserMessage(msg.id, trimmed);
                      }
                      setEditingId(null);
                    }}
                    className="h-7 rounded-md bg-primary px-2.5 text-[12px] font-medium text-white hover:bg-primary-hover"
                  >
                    Save & resend
                  </button>
                </div>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(msg.id);
                    setEditDraft(msg.content);
                  }}
                  title="Edit message"
                  aria-label="Edit message"
                  className="self-center rounded-md p-1.5 text-text-muted opacity-0 transition-opacity group-hover:opacity-100 hover:bg-bg-subtle hover:text-text-primary"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <div className="max-w-[80%] space-y-1.5 rounded-md border border-border-default bg-bg-app px-4 py-2.5 text-[13.5px] leading-relaxed text-text-primary">
                  {msg.attachments && msg.attachments.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {msg.attachments.map((file) => (
                        <span
                          key={file}
                          className="inline-flex items-center gap-1 rounded border border-border-default bg-white px-2 py-0.5 text-[11px] font-medium text-text-secondary"
                        >
                          <Paperclip className="h-3 w-3" />
                          {file}
                        </span>
                      ))}
                    </div>
                  ) : null}
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                </div>
              </>
            )}
          </div>
        ) : (
          <div key={msg.id} className="flex items-start gap-3">
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border-default bg-white">
              <SparkMarkIcon className="h-4 w-4" />
            </div>

            <div className="min-w-0 flex-1 space-y-2.5">
              <div className="flex items-center gap-2 text-[11.5px] text-text-muted">
                <span className="font-medium text-text-primary">Chat Bot</span>
                {msg.modelLabel ? <span>· {msg.modelLabel}</span> : null}
                <span>· {msg.timestamp}</span>
              </div>

              <div className="space-y-3 rounded-md border border-border-subtle bg-white p-3.5 text-[13.5px] leading-relaxed text-text-primary">
                <p className="whitespace-pre-wrap">{msg.content}</p>

                {msg.structuredCard ? (
                  <div className="overflow-hidden rounded-md border border-border-default bg-bg-app/60">
                    <div className="border-b border-border-subtle px-3 py-2 text-[12px] font-semibold text-text-primary">
                      {msg.structuredCard.title}
                    </div>
                    <div className="divide-y divide-border-subtle">
                      {msg.structuredCard.items.map((row) => (
                        <div
                          key={row.label}
                          className="flex items-center justify-between gap-4 px-3 py-1.5 text-[12px]"
                        >
                          <span className="text-text-muted">{row.label}</span>
                          <span className="font-medium text-text-primary">
                            {row.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleCopy(msg.id, msg.content)}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11.5px] text-text-muted hover:bg-bg-subtle hover:text-text-primary"
                >
                  {copiedId === msg.id ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-600" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onRegenerate(msg.id)}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11.5px] text-text-muted hover:bg-bg-subtle hover:text-text-primary"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Regenerate</span>
                </button>
                <button
                  type="button"
                  onClick={() => onFeedback(msg.id, "up")}
                  aria-label="Helpful response"
                  className={cn(
                    "inline-flex items-center rounded-md p-1.5 transition-colors hover:bg-bg-subtle",
                    msg.feedback === "up"
                      ? "text-emerald-600"
                      : "text-text-muted hover:text-text-primary",
                  )}
                >
                  <ThumbsUp className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  onClick={() => onFeedback(msg.id, "down")}
                  aria-label="Needs improvement"
                  className={cn(
                    "inline-flex items-center rounded-md p-1.5 transition-colors hover:bg-bg-subtle",
                    msg.feedback === "down"
                      ? "text-rose-600"
                      : "text-text-muted hover:text-text-primary",
                  )}
                >
                  <ThumbsDown className="h-3 w-3" />
                </button>
              </div>

              {msg.id === lastAssistantId &&
              msg.followUps &&
              msg.followUps.length > 0 &&
              !isGenerating ? (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {msg.followUps.map((followUp) => (
                    <button
                      key={followUp}
                      type="button"
                      onClick={() => onSelectFollowUp(followUp)}
                      className="rounded-md border border-border-default bg-white px-2.5 py-1 text-[12px] font-medium text-text-secondary transition-colors hover:border-border-strong hover:bg-bg-app hover:text-text-primary"
                    >
                      {followUp}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        ),
      )}

      {isGenerating ? (
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border-default bg-white">
            <SparkMarkIcon className="h-4 w-4 animate-spin" />
          </div>
          <div className="rounded-md border border-border-subtle bg-bg-app px-3.5 py-2.5 text-[13px] text-text-muted">
            Thinking across your workspace...
          </div>
        </div>
      ) : null}
    </div>
  );
}
