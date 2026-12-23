import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button, Input, Modal } from "../../../components/common";
import type { MemoryFact, ModelOptionId } from "../../../types/chat.types";

interface MemoryModalProps {
  open: boolean;
  memories: MemoryFact[];
  onClose: () => void;
  onToggle: (id: string) => void;
  onAdd: (title: string, detail: string) => void;
  onDelete: (id: string) => void;
}

export function MemoryModal({
  open,
  memories,
  onClose,
  onToggle,
  onAdd,
  onDelete,
}: MemoryModalProps) {
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");

  const handleAdd = () => {
    if (!title.trim() || !detail.trim()) return;
    onAdd(title.trim(), detail.trim());
    setTitle("");
    setDetail("");
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Workspace Memory"
      subtitle="Saved preferences and context applied across your chats"
    >
      <div className="space-y-4">
        <div className="space-y-2">
          {memories.map((mem) => (
            <div
              key={mem.id}
              className="flex items-start justify-between gap-3 rounded-md border border-border-default bg-bg-app p-3"
            >
              <div className="min-w-0">
                <p className="text-[13px] font-medium text-text-primary">
                  {mem.title}
                </p>
                <p className="mt-0.5 text-[12px] text-text-secondary">
                  {mem.detail}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <input
                  type="checkbox"
                  checked={mem.enabled}
                  onChange={() => onToggle(mem.id)}
                  aria-label={`Toggle ${mem.title}`}
                  className="h-4 w-4 rounded border-border-default accent-primary"
                />
                <button
                  type="button"
                  onClick={() => onDelete(mem.id)}
                  aria-label={`Delete ${mem.title}`}
                  className="rounded p-1 text-text-muted hover:bg-white hover:text-rose-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-2 rounded-md border border-border-subtle bg-white p-3">
          <p className="text-[12px] font-medium text-text-primary">
            Add new memory
          </p>
          <Input
            placeholder="Title (e.g. Fiscal year start)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Input
            placeholder="Rule or preference..."
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
          />
          <div className="flex justify-end">
            <Button
              size="sm"
              variant="primary"
              leftIcon={<Plus className="h-3.5 w-3.5" />}
              onClick={handleAdd}
              disabled={!title.trim() || !detail.trim()}
            >
              Save memory
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}

interface ChatSettingsModalProps {
  open: boolean;
  selectedModel: ModelOptionId;
  responseTone: "concise" | "detailed";
  onModelChange: (model: ModelOptionId) => void;
  onToneChange: (tone: "concise" | "detailed") => void;
  onClose: () => void;
}

export function ChatSettingsModal({
  open,
  selectedModel,
  responseTone,
  onModelChange,
  onToneChange,
  onClose,
}: ChatSettingsModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Chat Bot Settings"
      subtitle="Configure default response style and workspace tools"
      footer={
        <Button variant="primary" onClick={onClose}>
          Done
        </Button>
      }
    >
      <div className="space-y-4 text-[13px]">
        <div>
          <p className="mb-1.5 text-[12.5px] font-medium text-text-primary">
            Default response mode
          </p>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: "model-fusion", label: "Model Fusion" },
                { id: "fast-draft", label: "Fast Draft" },
                { id: "deep-analysis", label: "Deep Analysis" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onModelChange(opt.id)}
                className={`h-8 rounded-md border text-[12px] font-medium ${
                  selectedModel === opt.id
                    ? "border-primary bg-bg-subtle text-text-primary"
                    : "border-border-default bg-white text-text-secondary hover:bg-bg-app"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-1.5 text-[12.5px] font-medium text-text-primary">
            Answer style
          </p>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: "concise", label: "Concise & structured" },
                { id: "detailed", label: "Detailed walkthrough" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onToneChange(opt.id)}
                className={`h-8 rounded-md border text-[12px] font-medium ${
                  responseTone === opt.id
                    ? "border-primary bg-bg-subtle text-text-primary"
                    : "border-border-default bg-white text-text-secondary hover:bg-bg-app"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
}
