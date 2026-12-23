export type ChatScopeId = "all" | "sales" | "finance" | "docs";

export type ModelOptionId = "model-fusion" | "fast-draft" | "deep-analysis";

export interface StructuredSummaryCard {
  title: string;
  items: Array<{ label: string; value: string }>;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  attachments?: string[];
  modelLabel?: string;
  feedback?: "up" | "down" | null;
  structuredCard?: StructuredSummaryCard;
  followUps?: string[];
}

export interface PreviousChatItem {
  id: string;
  title: string;
  updatedAt: string;
  scope: ChatScopeId;
  accentColor: string;
  pinned?: boolean;
  messages: ChatMessage[];
}

export interface SuggestedAppItem {
  id: string;
  name: string;
  category: string;
  description: string;
  samplePrompt: string;
  badgeBg: string;
  badgeText: string;
  initials: string;
}

export interface MemoryFact {
  id: string;
  title: string;
  detail: string;
  enabled: boolean;
}
