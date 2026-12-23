import {
  AtSign,
  Check,
  Mic,
  Paperclip,
  Plus,
  Send,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useState, type KeyboardEvent } from "react";
import type { ModelOptionId } from "../../../types/chat.types";
import { cn } from "../../../utils/helpers";

const EXAMPLE_PROMPT = "Create an invoice for 40 extra seats at $30, due in 30 days";

const SAMPLE_ATTACHMENTS = [
  "Q3_Pipeline_Summary.pdf",
  "Acme_Contract_2026.docx",
  "Overdue_Invoices.csv",
];

const MENTION_ENTITIES = [
  "@Acme Corp",
  "@Quantum Innovations",
  "@Pinnacle Software",
  "@Horizon Media",
];

const SKILL_OPTIONS = [
  "Invoices & Billing",
  "CRM & Pipeline",
  "Email Drafting",
  "Docs Summary",
];

const MODEL_OPTIONS: Array<{ id: ModelOptionId; label: string; desc: string }> = [
  { id: "model-fusion", label: "Model Fusion", desc: "Balanced speed & accuracy" },
  { id: "fast-draft", label: "Fast Draft", desc: "Quick replies & messages" },
  { id: "deep-analysis", label: "Deep Analysis", desc: "Complex reports & audits" },
];

interface PromptComposerProps {
  value: string;
  onChange: (value: string) => void;
  attachments: string[];
  onAttachmentsChange: (files: string[]) => void;
  selectedModel: ModelOptionId;
  onModelChange: (model: ModelOptionId) => void;
  enabledSkills: string[];
  onToggleSkill: (skill: string) => void;
  onSubmit: () => void;
  isGenerating?: boolean;
  compact?: boolean;
}

export function PromptComposer({
  value,
  onChange,
  attachments,
  onAttachmentsChange,
  selectedModel,
  onModelChange,
  enabledSkills,
  onToggleSkill,
  onSubmit,
  isGenerating = false,
  compact = false,
}: PromptComposerProps) {
  const [openMenu, setOpenMenu] = useState<
    "attach" | "mention" | "skills" | "model" | null
  >(null);
  const [micActive, setMicActive] = useState(false);

  const activeModelMeta =
    MODEL_OPTIONS.find((m) => m.id === selectedModel) ?? MODEL_OPTIONS[0];

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Tab" && !value.trim()) {
      event.preventDefault();
      onChange(EXAMPLE_PROMPT);
      return;
    }
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (value.trim() && !isGenerating) {
        setOpenMenu(null);
        onSubmit();
      }
    }
  };

  const toggleAttachment = (file: string) => {
    if (attachments.includes(file)) {
      onAttachmentsChange(attachments.filter((f) => f !== file));
    } else {
      onAttachmentsChange([...attachments, file]);
    }
    setOpenMenu(null);
  };

  const insertMention = (mention: string) => {
    const prefix = value.trim().length > 0 && !value.endsWith(" ") ? " " : "";
    onChange(`${value}${prefix}${mention} `);
    setOpenMenu(null);
  };

  return (
    <div className="relative mx-auto w-full max-w-[660px]">
      {/* Subtle multi-color ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-lg bg-[linear-gradient(115deg,rgba(244,114,182,0.16),rgba(139,92,246,0.16),rgba(56,189,248,0.16))] blur-md"
      />

      <div className="relative rounded-md border border-border-default bg-white px-3.5 pt-3 pb-2.5 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
        {attachments.length > 0 ? (
          <div className="mb-2 flex flex-wrap gap-1.5">
            {attachments.map((file) => (
              <span
                key={file}
                className="inline-flex items-center gap-1 rounded-md border border-border-default bg-bg-app px-2 py-0.5 text-[11.5px] font-medium text-text-primary"
              >
                <Paperclip className="h-3 w-3 text-text-muted" />
                <span>{file}</span>
                <button
                  type="button"
                  onClick={() => toggleAttachment(file)}
                  aria-label={`Remove ${file}`}
                  className="ml-0.5 text-text-muted hover:text-text-primary"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        ) : null}

        <div className="relative">
          <textarea
            rows={compact ? 1 : 2}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              compact
                ? "Ask a follow-up question..."
                : EXAMPLE_PROMPT
            }
            className="no-scrollbar w-full resize-none bg-transparent pr-12 text-[13.5px] leading-relaxed text-text-primary placeholder:text-text-placeholder focus:outline-none"
          />

          {!value && !compact ? (
            <button
              type="button"
              onClick={() => onChange(EXAMPLE_PROMPT)}
              title="Press Tab to fill example"
              className="absolute top-0.5 right-0 rounded border border-border-default bg-bg-app px-1.5 py-0.5 text-[10.5px] font-medium text-text-muted hover:bg-bg-subtle hover:text-text-primary"
            >
              Tab
            </button>
          ) : null}
        </div>

        {/* Bottom toolbar */}
        <div className="mt-2 flex items-center justify-between gap-2 pt-1">
          <div className="relative flex flex-wrap items-center gap-1">
            <button
              type="button"
              onClick={() =>
                setOpenMenu((prev) => (prev === "attach" ? null : "attach"))
              }
              title="Attach workspace file"
              aria-label="Attach workspace file"
              className={cn(
                "inline-flex h-7 w-7 items-center justify-center rounded-md text-text-muted transition-colors hover:bg-bg-subtle hover:text-text-primary",
                openMenu === "attach" && "bg-bg-subtle text-text-primary",
              )}
            >
              <Plus className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() =>
                setOpenMenu((prev) => (prev === "mention" ? null : "mention"))
              }
              title="Mention customer"
              aria-label="Mention customer"
              className={cn(
                "inline-flex h-7 w-7 items-center justify-center rounded-md text-text-muted transition-colors hover:bg-bg-subtle hover:text-text-primary",
                openMenu === "mention" && "bg-bg-subtle text-text-primary",
              )}
            >
              <AtSign className="h-3.5 w-3.5" />
            </button>

            <span className="mx-0.5 h-3.5 w-px bg-border-subtle" />

            <button
              type="button"
              onClick={() =>
                setOpenMenu((prev) => (prev === "skills" ? null : "skills"))
              }
              className={cn(
                "inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-[12px] font-medium text-text-secondary transition-colors hover:bg-bg-subtle hover:text-text-primary",
                openMenu === "skills" && "bg-bg-subtle text-text-primary",
              )}
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-text-muted" />
              <span>
                Tools
                {enabledSkills.length > 0 ? ` (${enabledSkills.length})` : ""}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                setOpenMenu((prev) => (prev === "model" ? null : "model"))
              }
              className={cn(
                "inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-[12px] font-medium text-text-primary transition-colors hover:bg-bg-subtle",
                openMenu === "model" && "bg-bg-subtle",
              )}
            >
              <span className="flex items-center -space-x-1" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-[radial-gradient(circle_at_30%_30%,#fde68a,#f43f5e)] ring-1 ring-white" />
                <span className="h-3 w-3 rounded-full bg-[radial-gradient(circle_at_30%_30%,#ddd6fe,#8b5cf6)] ring-1 ring-white" />
                <span className="h-3 w-3 rounded-full bg-[radial-gradient(circle_at_30%_30%,#bae6fd,#3b82f6)] ring-1 ring-white" />
              </span>
              <span>{activeModelMeta.label}</span>
            </button>

            {/* Popovers */}
            {openMenu === "attach" ? (
              <div className="absolute bottom-9 left-0 z-30 w-60 rounded-md border border-border-default bg-white p-1.5 shadow-lg">
                <p className="px-2 py-1 text-[11px] font-medium text-text-muted">
                  Attach workspace file
                </p>
                {SAMPLE_ATTACHMENTS.map((file) => {
                  const active = attachments.includes(file);
                  return (
                    <button
                      key={file}
                      type="button"
                      onClick={() => toggleAttachment(file)}
                      className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-[12px] text-text-primary hover:bg-bg-subtle"
                    >
                      <span className="truncate">{file}</span>
                      {active ? <Check className="h-3.5 w-3.5 text-[#2563eb]" /> : null}
                    </button>
                  );
                })}
              </div>
            ) : null}

            {openMenu === "mention" ? (
              <div className="absolute bottom-9 left-8 z-30 w-52 rounded-md border border-border-default bg-white p-1.5 shadow-lg">
                <p className="px-2 py-1 text-[11px] font-medium text-text-muted">
                  Mention account
                </p>
                {MENTION_ENTITIES.map((entity) => (
                  <button
                    key={entity}
                    type="button"
                    onClick={() => insertMention(entity)}
                    className="block w-full rounded-md px-2 py-1.5 text-left text-[12px] text-text-primary hover:bg-bg-subtle"
                  >
                    {entity}
                  </button>
                ))}
              </div>
            ) : null}

            {openMenu === "skills" ? (
              <div className="absolute bottom-9 left-16 z-30 w-56 rounded-md border border-border-default bg-white p-1.5 shadow-lg">
                <p className="px-2 py-1 text-[11px] font-medium text-text-muted">
                  Active workspace tools
                </p>
                {SKILL_OPTIONS.map((skill) => {
                  const active = enabledSkills.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => onToggleSkill(skill)}
                      className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-[12px] text-text-primary hover:bg-bg-subtle"
                    >
                      <span>{skill}</span>
                      {active ? <Check className="h-3.5 w-3.5 text-[#2563eb]" /> : null}
                    </button>
                  );
                })}
              </div>
            ) : null}

            {openMenu === "model" ? (
              <div className="absolute bottom-9 left-32 z-30 w-56 rounded-md border border-border-default bg-white p-1.5 shadow-lg">
                <p className="px-2 py-1 text-[11px] font-medium text-text-muted">
                  Select response mode
                </p>
                {MODEL_OPTIONS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      onModelChange(m.id);
                      setOpenMenu(null);
                    }}
                    className={cn(
                      "flex w-full items-start justify-between rounded-md px-2 py-1.5 text-left hover:bg-bg-subtle",
                      selectedModel === m.id && "bg-bg-subtle",
                    )}
                  >
                    <div>
                      <p className="text-[12px] font-medium text-text-primary">
                        {m.label}
                      </p>
                      <p className="text-[11px] text-text-muted">{m.desc}</p>
                    </div>
                    {selectedModel === m.id ? (
                      <Check className="mt-0.5 h-3.5 w-3.5 text-[#2563eb]" />
                    ) : null}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setMicActive((prev) => !prev)}
              aria-label={micActive ? "Stop voice input" : "Start voice input"}
              title={micActive ? "Listening..." : "Voice input"}
              className={cn(
                "inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors",
                micActive
                  ? "bg-rose-50 text-rose-600"
                  : "text-text-muted hover:bg-bg-subtle hover:text-text-primary",
              )}
            >
              <Mic className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              disabled={!value.trim() || isGenerating}
              onClick={() => {
                setOpenMenu(null);
                onSubmit();
              }}
              aria-label="Send message"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[linear-gradient(135deg,#f43f5e,#a855f7_55%,#3b82f6)] text-white shadow-xs transition-opacity hover:opacity-90 disabled:opacity-45"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
