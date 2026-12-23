import {
  Check,
  ChevronDown,
  History,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Share,
} from "lucide-react";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useMobileMenu } from "../../../hooks/useMobileMenu";
import { useSidebar } from "../../../hooks/useSidebar";
import { useUIContext } from "../../../hooks/useUIContext";
import { getRouteMeta } from "../../../routes/route.config";
import { SparkMarkIcon } from "../../common/SparkMarkIcon";
import { Breadcrumbs } from "./Breadcrumbs";
import { QuickChatModal } from "./QuickChatModal";
import { UserMenu } from "./UserMenu";

export function Navbar() {
  const { pathname } = useLocation();
  const routeMeta = getRouteMeta(pathname);
  const { isCollapsed, toggleSidebar } = useSidebar();
  const { openMobileMenu } = useMobileMenu();
  const { quickChatOpen, setQuickChatOpen, setMemoryOpen } = useUIContext();
  const [chatMenuOpen, setChatMenuOpen] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  const handleShare = () => {
    void navigator.clipboard?.writeText(window.location.href);
    setCopiedShare(true);
    window.setTimeout(() => setCopiedShare(false), 1800);
  };

  return (
    <>
      <header className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-border-subtle bg-white px-4">
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={openMobileMenu}
            aria-label="Open navigation menu"
            className="rounded-md p-1.5 text-text-muted hover:bg-bg-subtle hover:text-text-primary lg:hidden"
          >
            <Menu className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleSidebar}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden rounded-md p-1.5 text-text-muted hover:bg-bg-subtle hover:text-text-primary lg:inline-flex"
          >
            {isCollapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>

          <Breadcrumbs
            items={routeMeta.breadcrumbs}
            icon={routeMeta.icon}
            useSparkIcon={pathname === "/chat"}
          />
        </div>

        <div className="relative flex shrink-0 items-center gap-2">
          <div className="flex h-[30px] items-center overflow-hidden rounded-md border border-border-default bg-white">
            <button
              type="button"
              onClick={() => setQuickChatOpen(true)}
              className="flex h-full items-center gap-1.5 px-2.5 text-[12.5px] font-medium text-text-primary hover:bg-bg-subtle"
            >
              <SparkMarkIcon className="h-3.5 w-3.5 shrink-0" />
              <span>Quick Chat</span>
            </button>
            <span className="h-4 w-px bg-border-default" />
            <button
              type="button"
              onClick={() => setChatMenuOpen((prev) => !prev)}
              aria-label="Quick chat options"
              className="flex h-full items-center px-1.5 text-text-muted hover:bg-bg-subtle hover:text-text-primary"
            >
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>

          {chatMenuOpen ? (
            <div className="absolute top-10 right-36 z-30 w-52 rounded-md border border-border-default bg-white p-1.5 shadow-md">
              <button
                type="button"
                onClick={() => {
                  setChatMenuOpen(false);
                  setQuickChatOpen(true);
                }}
                className="block w-full rounded-md px-2.5 py-1.5 text-left text-[12.5px] text-text-primary hover:bg-bg-subtle"
              >
                Ask about overdue invoices
              </button>
              <button
                type="button"
                onClick={() => {
                  setChatMenuOpen(false);
                  setQuickChatOpen(true);
                }}
                className="block w-full rounded-md px-2.5 py-1.5 text-left text-[12.5px] text-text-primary hover:bg-bg-subtle"
              >
                Draft customer follow-up
              </button>
            </div>
          ) : null}

          <button
            type="button"
            onClick={() => setMemoryOpen(true)}
            className="hidden h-[30px] items-center gap-1.5 rounded-md px-2.5 text-[12.5px] font-medium text-text-secondary transition-colors hover:bg-bg-subtle hover:text-text-primary sm:inline-flex"
          >
            <History className="h-3.5 w-3.5" />
            <span>Memory</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="hidden h-[30px] items-center gap-1.5 rounded-md px-2.5 text-[12.5px] font-medium text-text-secondary transition-colors hover:bg-bg-subtle hover:text-text-primary sm:inline-flex"
          >
            {copiedShare ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                <span className="text-emerald-700">Copied</span>
              </>
            ) : (
              <>
                <Share className="h-3.5 w-3.5" />
                <span>Share</span>
              </>
            )}
          </button>

          <span className="hidden h-4 w-px bg-border-subtle sm:inline-block" />

          <UserMenu />
        </div>
      </header>

      <QuickChatModal
        open={quickChatOpen}
        onClose={() => setQuickChatOpen(false)}
        contextBanner="Connected workspace data includes Customers, Invoices, Contracts, Emails, and Meetings."
        suggestions={[
          "Summarize overdue invoices",
          "Top leads from September",
          "What meetings are today?",
        ]}
        generateReply={(q) =>
          `Quick workspace summary for "${q}":\n• 3 overdue invoices totaling $11,550\n• Top active lead: Quantum Innovations (Score 94)\n• Start a full thread in the Chat Bot composer for detailed actions.`
        }
      />
    </>
  );
}
