import {
  Download,
  FastForward,
  History,
  Mail,
  Maximize2,
  MessageSquare,
  Minimize2,
  MoreHorizontal,
  Pin,
  PlusCircle,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Trash2,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { HeroBurstMark, SparkMarkIcon } from "../../components/common/SparkMarkIcon";
import chatDataJson from "../../data/chatData.json";
import { useUIContext } from "../../hooks/useUIContext";
import type {
  ChatMessage,
  ChatScopeId,
  MemoryFact,
  ModelOptionId,
  PreviousChatItem,
  StructuredSummaryCard,
  SuggestedAppItem,
} from "../../types/chat.types";
import { cn } from "../../utils/helpers";
import { ChatSettingsModal, MemoryModal } from "./components/ChatModals";
import { ChatThreadView } from "./components/ChatThreadView";
import { PromptComposer } from "./components/PromptComposer";

const INITIAL_CHATS = chatDataJson.previousChats as PreviousChatItem[];
const SUGGESTED_APPS = chatDataJson.suggestedApps as SuggestedAppItem[];
const INITIAL_MEMORIES = chatDataJson.memories as MemoryFact[];
const STORAGE_KEY = "locally.chat-bot.state.v1";

interface PersistedChatState {
  previousChats?: PreviousChatItem[];
  memories?: MemoryFact[];
  selectedModel?: ModelOptionId;
  responseTone?: "concise" | "detailed";
}

function loadPersistedChatState(): PersistedChatState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as PersistedChatState;
  } catch {
    return {};
  }
}

const SCOPE_TABS: Array<{ id: ChatScopeId; label: string }> = [
  { id: "all", label: "All Workspace" },
  { id: "sales", label: "Sales & CRM" },
  { id: "finance", label: "Finance" },
  { id: "docs", label: "Documents" },
];

const QUICK_ACTIONS = [
  {
    id: "message",
    label: "Message someone",
    icon: MessageSquare,
    prompt: "Send a quick message to Elena Rostova about tomorrow's QBR deck",
  },
  {
    id: "summarise",
    label: "Summarise contract",
    icon: FastForward,
    prompt: "Summarize key renewal terms and SLA dates in Acme_Contract_2026.docx",
  },
  {
    id: "email",
    label: "Email customer",
    icon: Mail,
    prompt: "Draft a follow-up email to Quantum Innovations with our Q4 roadmap",
  },
  {
    id: "note",
    label: "Add note",
    icon: PlusCircle,
    prompt: "Create a workspace note summarizing today's customer priorities",
  },
];

function buildAssistantPayload(
  prompt: string,
  scope: ChatScopeId,
  tone: "concise" | "detailed",
  attachments: string[],
): {
  content: string;
  structuredCard?: StructuredSummaryCard;
  followUps: string[];
} {
  const lower = prompt.toLowerCase();
  const attachmentNote =
    attachments.length > 0
      ? `\n\nReferenced files: ${attachments.join(", ")}.`
      : "";

  if (lower.includes("invoice")) {
    return {
      content: `Drafted Invoice INV-2048 and attached it to Finance → Invoices.${attachmentNote}`,
      structuredCard: {
        title: "Draft Invoice · INV-2048",
        items: [
          { label: "Line item", value: "40 × Enterprise Seat Expansion" },
          { label: "Unit price", value: "$30.00 / seat" },
          { label: "Total due", value: "$1,200.00 USD" },
          { label: "Terms", value: "Net 30 · Due Nov 22, 2026" },
        ],
      },
      followUps: [
        "Send invoice to Acme Corp billing contact",
        "Add a 10% volume discount",
        "Schedule a payment reminder",
      ],
    };
  }

  if (lower.includes("contract") || lower.includes("summarise") || lower.includes("summarize")) {
    return {
      content: `Here are the key commercial terms extracted from your contract:${attachmentNote}`,
      structuredCard: {
        title: "Contract Renewal Summary",
        items: [
          { label: "Agreement term", value: "24 months (auto-renew)" },
          { label: "Notice window", value: "45 days prior to renewal" },
          { label: "SLA uptime", value: "99.95% · 2h priority response" },
          { label: "Next milestone", value: "Legal review before Friday" },
        ],
      },
      followUps: [
        "Draft a redline email to Legal",
        "Set a renewal reminder 45 days early",
      ],
    };
  }

  if (lower.includes("email") || lower.includes("message")) {
    return {
      content: `Subject: Quick follow-up & Q4 next steps\n\nHi team,\n\nSharing a brief recap of our upcoming milestones and key action items for this week. Let me know if you'd like any adjustments before we finalize.\n\nBest,\nJane Moore${attachmentNote}`,
      followUps: [
        "Make the tone shorter",
        "Add tomorrow's QBR meeting link",
      ],
    };
  }

  const scopeLabel =
    SCOPE_TABS.find((t) => t.id === scope)?.label ?? "All Workspace";
  const detailLine =
    tone === "detailed"
      ? "\n\nRecommended next steps:\n1. Review matching records in your workspace.\n2. Share summary with account owners.\n3. Schedule a check-in if action items remain open."
      : "";

  return {
    content: `Completed your request across ${scopeLabel}:\n\n• Analyzed workspace context for: "${prompt}"\n• Found 4 matching records updated this week\n• Prepared a structured summary ready to copy or share.${detailLine}${attachmentNote}`,
    followUps: [
      "Turn this into action items",
      "Draft a summary email for my team",
    ],
  };
}

function exportConversationMarkdown(title: string, messages: ChatMessage[]) {
  const lines = [
    `# ${title}`,
    "",
    ...messages.flatMap((m) => [
      `### ${m.role === "user" ? "Jane Moore" : "Chat Bot"} (${m.timestamp})`,
      m.content,
      "",
    ]),
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "chat"}.md`;
  a.click();
  URL.revokeObjectURL(url);
}

export function ChatBotPage() {
  const { memoryOpen, setMemoryOpen } = useUIContext();
  const [persisted] = useState<PersistedChatState>(() => loadPersistedChatState());

  const [activeScope, setActiveScope] = useState<ChatScopeId>("all");
  const [selectedModel, setSelectedModel] = useState<ModelOptionId>(
    persisted.selectedModel ?? "model-fusion",
  );
  const [enabledSkills, setEnabledSkills] = useState<string[]>([
    "Invoices & Billing",
    "CRM & Pipeline",
  ]);
  const [responseTone, setResponseTone] = useState<"concise" | "detailed">(
    persisted.responseTone ?? "concise",
  );

  const [promptValue, setPromptValue] = useState("");
  const [attachments, setAttachments] = useState<string[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const [previousChats, setPreviousChats] = useState<PreviousChatItem[]>(
    persisted.previousChats && persisted.previousChats.length > 0
      ? persisted.previousChats
      : INITIAL_CHATS,
  );
  const [chatsExpanded, setChatsExpanded] = useState(false);
  const [appsExpanded, setAppsExpanded] = useState(false);
  const [appFilterOpen, setAppFilterOpen] = useState(false);
  const [appFilterQuery, setAppFilterQuery] = useState("");

  const [historyOpen, setHistoryOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [memories, setMemories] = useState<MemoryFact[]>(
    persisted.memories && persisted.memories.length > 0
      ? persisted.memories
      : INITIAL_MEMORIES,
  );

  useEffect(() => {
    try {
      const payload: PersistedChatState = {
        previousChats,
        memories,
        selectedModel,
        responseTone,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [previousChats, memories, selectedModel, responseTone]);

  const visiblePreviousChats = useMemo(() => {
    const scoped =
      activeScope === "all"
        ? previousChats
        : previousChats.filter((c) => c.scope === activeScope);
    const sorted = [...scoped].sort(
      (a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)),
    );
    return chatsExpanded ? sorted : sorted.slice(0, 4);
  }, [previousChats, activeScope, chatsExpanded]);

  const visibleSuggestedApps = useMemo(() => {
    const q = appFilterQuery.trim().toLowerCase();
    const filtered = q
      ? SUGGESTED_APPS.filter(
          (app) =>
            app.name.toLowerCase().includes(q) ||
            app.category.toLowerCase().includes(q) ||
            app.description.toLowerCase().includes(q),
        )
      : SUGGESTED_APPS;
    return appsExpanded ? filtered : filtered.slice(0, 4);
  }, [appFilterQuery, appsExpanded]);

  const toggleSkill = (skill: string) => {
    setEnabledSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill],
    );
  };

  const handleStartFromScratch = () => {
    setActiveChatId(null);
    setMessages([]);
    setPromptValue("");
    setAttachments([]);
    setIsGenerating(false);
  };

  const saveConversationMessages = (
    chatId: string,
    titleSeed: string,
    nextMessages: ChatMessage[],
  ) => {
    setPreviousChats((prev) => {
      const exists = prev.some((c) => c.id === chatId);
      if (exists) {
        return prev.map((c) =>
          c.id === chatId
            ? { ...c, updatedAt: "Just now", messages: nextMessages }
            : c,
        );
      }
      const created: PreviousChatItem = {
        id: chatId,
        title: titleSeed.length > 68 ? `${titleSeed.slice(0, 68)}...` : titleSeed,
        updatedAt: "Just now",
        scope: activeScope,
        accentColor: "text-violet-500",
        messages: nextMessages,
      };
      return [created, ...prev];
    });
  };

  const sendPrompt = (overridePrompt?: string) => {
    const text = (overridePrompt ?? promptValue).trim();
    if (!text || isGenerating) return;

    const targetChatId = activeChatId ?? `chat-${Date.now()}`;
    if (!activeChatId) setActiveChatId(targetChatId);

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: "Just now",
      attachments: attachments.length > 0 ? [...attachments] : undefined,
    };

    const currentAttachments = [...attachments];
    const withUser = [...messages, userMsg];
    setMessages(withUser);
    setPromptValue("");
    setAttachments([]);
    setIsGenerating(true);

    window.setTimeout(() => {
      const modelLabel =
        selectedModel === "fast-draft"
          ? "Fast Draft"
          : selectedModel === "deep-analysis"
            ? "Deep Analysis"
            : "Model Fusion";
      const payload = buildAssistantPayload(
        text,
        activeScope,
        responseTone,
        currentAttachments,
      );

      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: payload.content,
        timestamp: "Just now",
        modelLabel,
        structuredCard: payload.structuredCard,
        followUps: payload.followUps,
      };

      const fullMessages = [...withUser, assistantMsg];
      setMessages(fullMessages);
      saveConversationMessages(targetChatId, withUser[0]?.content ?? text, fullMessages);
      setIsGenerating(false);
    }, 320);
  };

  const handleRegenerate = (assistantMessageId: string) => {
    const index = messages.findIndex((m) => m.id === assistantMessageId);
    if (index <= 0) return;
    const prevUser = [...messages.slice(0, index)]
      .reverse()
      .find((m) => m.role === "user");
    if (!prevUser) return;

    const payload = buildAssistantPayload(
      prevUser.content,
      activeScope,
      responseTone === "concise" ? "detailed" : "concise",
      prevUser.attachments ?? [],
    );

    const updated = messages.map((m) =>
      m.id === assistantMessageId
        ? {
            ...m,
            content: payload.content,
            structuredCard: payload.structuredCard,
            followUps: payload.followUps,
            timestamp: "Updated just now",
          }
        : m,
    );
    setMessages(updated);
    if (activeChatId) {
      saveConversationMessages(activeChatId, prevUser.content, updated);
    }
  };

  const handleFeedback = (messageId: string, value: "up" | "down") => {
    const updated = messages.map((m) =>
      m.id === messageId
        ? { ...m, feedback: m.feedback === value ? null : value }
        : m,
    );
    setMessages(updated);
    if (activeChatId) {
      saveConversationMessages(activeChatId, messages[0]?.content ?? "Chat", updated);
    }
  };

  const handleEditUserMessage = (messageId: string, nextContent: string) => {
    const idx = messages.findIndex((m) => m.id === messageId);
    if (idx === -1) return;
    const truncated = messages.slice(0, idx);
    const updatedUser: ChatMessage = {
      ...messages[idx],
      content: nextContent,
      timestamp: "Edited just now",
    };
    const nextThread = [...truncated, updatedUser];
    setMessages(nextThread);
    setIsGenerating(true);

    window.setTimeout(() => {
      const payload = buildAssistantPayload(
        nextContent,
        activeScope,
        responseTone,
        updatedUser.attachments ?? [],
      );
      const reply: ChatMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: payload.content,
        timestamp: "Just now",
        modelLabel: "Model Fusion",
        structuredCard: payload.structuredCard,
        followUps: payload.followUps,
      };
      const full = [...nextThread, reply];
      setMessages(full);
      if (activeChatId) {
        saveConversationMessages(activeChatId, full[0]?.content ?? nextContent, full);
      }
      setIsGenerating(false);
    }, 300);
  };

  const handleOpenPreviousChat = (chat: PreviousChatItem) => {
    setActiveChatId(chat.id);
    setActiveScope(chat.scope);
    setMessages(chat.messages);
    setHistoryOpen(false);
  };

  const handleTogglePinChat = (chatId: string) => {
    setPreviousChats((prev) =>
      prev.map((c) => (c.id === chatId ? { ...c, pinned: !c.pinned } : c)),
    );
  };

  const handleDeleteChat = (chatId: string) => {
    setPreviousChats((prev) => prev.filter((c) => c.id !== chatId));
    if (activeChatId === chatId) {
      handleStartFromScratch();
    }
  };

  const handleRefreshChats = () => {
    setPreviousChats((prev) => {
      if (prev.length <= 1) return prev;
      return [...prev.slice(1), prev[0]];
    });
  };

  const activeChatTitle =
    previousChats.find((c) => c.id === activeChatId)?.title ??
    messages[0]?.content ??
    "New Chat";

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden bg-white">
      {/* Sub-toolbar */}
      <div className="relative flex h-11 shrink-0 items-center justify-between gap-3 border-b border-border-subtle px-4">
        <div className="no-scrollbar flex items-center gap-1 overflow-x-auto">
          {SCOPE_TABS.map((tab) => {
            const active = activeScope === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveScope(tab.id)}
                className={cn(
                  "inline-flex h-7 shrink-0 items-center gap-1.5 rounded-md px-2.5 text-[12.5px] transition-colors",
                  active
                    ? "bg-bg-subtle font-medium text-text-primary"
                    : "font-normal text-text-secondary hover:bg-bg-subtle/60 hover:text-text-primary",
                )}
              >
                {tab.id === "all" ? (
                  <SparkMarkIcon className="h-3.5 w-3.5 shrink-0" />
                ) : null}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <div className="relative">
            <button
              type="button"
              onClick={() => setHistoryOpen((prev) => !prev)}
              className="inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-[12.5px] font-medium text-text-secondary transition-colors hover:bg-bg-subtle hover:text-text-primary"
            >
              <History className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">History</span>
            </button>

            {historyOpen ? (
              <div className="no-scrollbar absolute top-8 right-0 z-30 max-h-72 w-72 overflow-y-auto rounded-md border border-border-default bg-white p-1.5 shadow-lg">
                <p className="px-2 py-1 text-[11px] font-medium text-text-muted">
                  Recent conversations
                </p>
                {previousChats.map((chat) => (
                  <button
                    key={chat.id}
                    type="button"
                    onClick={() => handleOpenPreviousChat(chat)}
                    className={cn(
                      "flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-[12px] hover:bg-bg-subtle",
                      activeChatId === chat.id && "bg-bg-subtle font-medium",
                    )}
                  >
                    <span className="truncate text-text-primary">{chat.title}</span>
                    <span className="shrink-0 text-[10.5px] text-text-muted">
                      {chat.updatedAt}
                    </span>
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <button
            type="button"
            onClick={handleStartFromScratch}
            className="inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-[12.5px] font-medium text-text-secondary transition-colors hover:bg-bg-subtle hover:text-text-primary"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Start from scratch</span>
          </button>

          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className="inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-[12.5px] font-medium text-text-secondary transition-colors hover:bg-bg-subtle hover:text-text-primary"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Settings</span>
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setMoreMenuOpen((prev) => !prev)}
              aria-label="More chat actions"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-text-muted hover:bg-bg-subtle hover:text-text-primary"
            >
              <MoreHorizontal className="h-4 w-4" />
            </button>

            {moreMenuOpen ? (
              <div className="absolute top-8 right-0 z-30 w-48 rounded-md border border-border-default bg-white p-1 shadow-md">
                <button
                  type="button"
                  onClick={() => {
                    setMoreMenuOpen(false);
                    handleStartFromScratch();
                  }}
                  className="block w-full rounded-md px-2.5 py-1.5 text-left text-[12.5px] text-text-primary hover:bg-bg-subtle"
                >
                  New conversation
                </button>
                <button
                  type="button"
                  disabled={messages.length === 0}
                  onClick={() => {
                    setMoreMenuOpen(false);
                    exportConversationMarkdown(activeChatTitle, messages);
                  }}
                  className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-[12.5px] text-text-primary hover:bg-bg-subtle disabled:opacity-45"
                >
                  <Download className="h-3.5 w-3.5 text-text-muted" />
                  <span>Export chat (.md)</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMoreMenuOpen(false);
                    setMemoryOpen(true);
                  }}
                  className="block w-full rounded-md px-2.5 py-1.5 text-left text-[12.5px] text-text-primary hover:bg-bg-subtle"
                >
                  Manage memory
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {/* Main Content */}
      {messages.length === 0 ? (
        <div className="no-scrollbar flex-1 overflow-y-auto px-5 pt-10 pb-8 sm:px-8">
          <div className="mx-auto flex w-full max-w-[1040px] flex-col">
            <div className="flex flex-col items-center text-center">
              <HeroBurstMark className="mb-3 h-7 w-7" />
              <h1 className="font-serif text-[32px] font-normal leading-tight tracking-[-0.02em] text-text-primary sm:text-[36px]">
                Good morning, Jane
              </h1>
              <p className="mt-1 text-[13.5px] text-text-secondary">
                How can I help you today?
              </p>
            </div>

            <div className="mt-6">
              <PromptComposer
                value={promptValue}
                onChange={setPromptValue}
                attachments={attachments}
                onAttachmentsChange={setAttachments}
                selectedModel={selectedModel}
                onModelChange={setSelectedModel}
                enabledSkills={enabledSkills}
                onToggleSkill={toggleSkill}
                onSubmit={() => sendPrompt()}
                isGenerating={isGenerating}
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {QUICK_ACTIONS.map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.id}
                    type="button"
                    onClick={() => setPromptValue(action.prompt)}
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border-default bg-white px-3 text-[12.5px] font-medium text-text-primary transition-colors hover:border-border-strong hover:bg-bg-app"
                  >
                    <Icon className="h-3.5 w-3.5 text-text-muted" />
                    <span>{action.label}</span>
                  </button>
                );
              })}
            </div>

            <section className="mt-12">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-[13.5px] font-semibold text-text-primary">
                  Previous chats
                </h2>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleRefreshChats}
                    className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-[12px] font-medium text-text-secondary hover:bg-bg-subtle hover:text-text-primary"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Refresh</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setChatsExpanded((prev) => !prev)}
                    className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-[12px] font-medium text-text-secondary hover:bg-bg-subtle hover:text-text-primary"
                  >
                    {chatsExpanded ? (
                      <>
                        <Minimize2 className="h-3.5 w-3.5" />
                        <span>Collapse</span>
                      </>
                    ) : (
                      <>
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>Expand</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {visiblePreviousChats.map((chat) => (
                  <div
                    key={chat.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleOpenPreviousChat(chat)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleOpenPreviousChat(chat);
                      }
                    }}
                    className="group flex flex-col justify-between rounded-md border border-border-default bg-white p-3.5 text-left transition-colors hover:border-border-strong hover:bg-bg-app/50"
                  >
                    <div className="mb-2.5 flex items-center justify-between gap-2">
                      <SparkMarkIcon className="h-3.5 w-3.5" />
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleTogglePinChat(chat.id);
                          }}
                          aria-label={chat.pinned ? "Unpin chat" : "Pin chat"}
                          className={cn(
                            "rounded p-1 transition-opacity hover:bg-bg-subtle",
                            chat.pinned
                              ? "text-[#2563eb] opacity-100"
                              : "text-text-muted opacity-0 group-hover:opacity-100 hover:text-text-primary",
                          )}
                        >
                          <Pin className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteChat(chat.id);
                          }}
                          aria-label="Delete chat"
                          className="rounded p-1 text-text-muted opacity-0 transition-opacity group-hover:opacity-100 hover:bg-bg-subtle hover:text-rose-600"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                    <p className="line-clamp-2 text-[12.5px] font-medium leading-snug text-text-primary">
                      {chat.title}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-8">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-[13.5px] font-semibold text-text-primary">
                  Suggested applications
                </h2>
                <div className="flex items-center gap-2">
                  {appFilterOpen ? (
                    <input
                      type="text"
                      value={appFilterQuery}
                      onChange={(e) => setAppFilterQuery(e.target.value)}
                      placeholder="Filter apps..."
                      autoFocus
                      className="h-7 w-40 rounded-md border border-border-default bg-white px-2.5 text-[12px] text-text-primary placeholder:text-text-placeholder focus:border-border-strong focus:outline-none"
                    />
                  ) : null}
                  <button
                    type="button"
                    onClick={() => {
                      setAppFilterOpen((prev) => !prev);
                      if (appFilterOpen) setAppFilterQuery("");
                    }}
                    className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-[12px] font-medium text-text-secondary hover:bg-bg-subtle hover:text-text-primary"
                  >
                    <Search className="h-3.5 w-3.5" />
                    <span>Search</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAppsExpanded((prev) => !prev)}
                    className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-[12px] font-medium text-text-secondary hover:bg-bg-subtle hover:text-text-primary"
                  >
                    {appsExpanded ? (
                      <>
                        <Minimize2 className="h-3.5 w-3.5" />
                        <span>Collapse</span>
                      </>
                    ) : (
                      <>
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>Expand</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {visibleSuggestedApps.map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => setPromptValue(app.samplePrompt)}
                    className="flex items-start gap-3 rounded-md border border-border-default bg-white p-3.5 text-left transition-colors hover:border-border-strong hover:bg-bg-app/50"
                  >
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[11px] font-semibold",
                        app.badgeBg,
                        app.badgeText,
                      )}
                    >
                      {app.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[12.5px] font-semibold text-text-primary">
                        {app.name}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-[11.5px] text-text-muted">
                        {app.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          </div>
        </div>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <div className="no-scrollbar flex-1 overflow-y-auto">
            <ChatThreadView
              messages={messages}
              isGenerating={isGenerating}
              onRegenerate={handleRegenerate}
              onFeedback={handleFeedback}
              onEditUserMessage={handleEditUserMessage}
              onSelectFollowUp={(followUp) => sendPrompt(followUp)}
            />
          </div>

          <div className="shrink-0 border-t border-border-subtle bg-white px-4 py-3">
            <PromptComposer
              value={promptValue}
              onChange={setPromptValue}
              attachments={attachments}
              onAttachmentsChange={setAttachments}
              selectedModel={selectedModel}
              onModelChange={setSelectedModel}
              enabledSkills={enabledSkills}
              onToggleSkill={toggleSkill}
              onSubmit={() => sendPrompt()}
              isGenerating={isGenerating}
              compact
            />
          </div>
        </div>
      )}

      <MemoryModal
        open={memoryOpen}
        memories={memories}
        onClose={() => setMemoryOpen(false)}
        onToggle={(id) =>
          setMemories((prev) =>
            prev.map((m) => (m.id === id ? { ...m, enabled: !m.enabled } : m)),
          )
        }
        onAdd={(title, detail) =>
          setMemories((prev) => [
            ...prev,
            { id: `mem-${Date.now()}`, title, detail, enabled: true },
          ])
        }
        onDelete={(id) =>
          setMemories((prev) => prev.filter((m) => m.id !== id))
        }
      />

      <ChatSettingsModal
        open={settingsOpen}
        selectedModel={selectedModel}
        responseTone={responseTone}
        onModelChange={setSelectedModel}
        onToneChange={setResponseTone}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  );
}
