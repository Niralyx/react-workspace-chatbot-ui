import type { BreadcrumbItem } from "../types/common.types";
import type { NavIconName } from "../types/navigation.types";

export interface RouteMeta {
  title: string;
  icon: NavIconName;
  breadcrumbs: BreadcrumbItem[];
}

const ROUTE_META_MAP: Record<string, RouteMeta> = {
  "/chat": {
    title: "Chat Bot",
    icon: "Sparkles",
    breadcrumbs: [{ label: "Chat Bot", path: "/chat" }, { label: "New Chat" }],
  },
  "/dashboard": {
    title: "Dashboard",
    icon: "Monitor",
    breadcrumbs: [{ label: "Dashboard" }],
  },
  "/inbox": {
    title: "Inbox",
    icon: "Inbox",
    breadcrumbs: [{ label: "Inbox" }],
  },
  "/messages": {
    title: "Messages",
    icon: "MessageSquare",
    breadcrumbs: [{ label: "Messages" }],
  },
  "/emails": {
    title: "Emails",
    icon: "Mail",
    breadcrumbs: [{ label: "Your Space" }, { label: "Emails" }],
  },
  "/meetings": {
    title: "Meetings",
    icon: "Video",
    breadcrumbs: [{ label: "Your Space" }, { label: "Meetings" }],
  },
  "/tasks": {
    title: "Tasks",
    icon: "CheckSquare",
    breadcrumbs: [{ label: "Your Space" }, { label: "Tasks" }],
  },
  "/notes": {
    title: "Notes",
    icon: "StickyNote",
    breadcrumbs: [{ label: "Your Space" }, { label: "Notes" }],
  },
  "/whiteboards": {
    title: "Whiteboards",
    icon: "Presentation",
    breadcrumbs: [{ label: "Your Space" }, { label: "Whiteboards" }],
  },
  "/leads": {
    title: "Leads",
    icon: "UserPlus",
    breadcrumbs: [{ label: "Company" }, { label: "Leads" }],
  },
  "/customers": {
    title: "Customers",
    icon: "Users",
    breadcrumbs: [{ label: "Company" }, { label: "Customers" }],
  },
  "/quotes": {
    title: "Quotes",
    icon: "FileText",
    breadcrumbs: [{ label: "Company" }, { label: "Quotes" }],
  },
  "/contracts": {
    title: "Contracts",
    icon: "FileCheck2",
    breadcrumbs: [{ label: "Company" }, { label: "Contracts" }],
  },
  "/products": {
    title: "Products",
    icon: "Package",
    breadcrumbs: [{ label: "Company" }, { label: "Products" }],
  },
  "/network": {
    title: "Network",
    icon: "GitFork",
    breadcrumbs: [{ label: "Company" }, { label: "Network" }],
  },
  "/helpdesk": {
    title: "Helpdesk",
    icon: "LifeBuoy",
    breadcrumbs: [{ label: "Company" }, { label: "Helpdesk" }],
  },
  "/documents": {
    title: "Documents",
    icon: "FileSpreadsheet",
    breadcrumbs: [{ label: "Company" }, { label: "Documents" }],
  },
  "/workflows": {
    title: "Workflows",
    icon: "Workflow",
    breadcrumbs: [{ label: "Company" }, { label: "Workflows" }],
  },
  "/finance/invoices": {
    title: "Invoices",
    icon: "Receipt",
    breadcrumbs: [
      { label: "Finance", path: "/finance/invoices" },
      { label: "Invoices" },
    ],
  },
  "/finance/balances": {
    title: "Balances",
    icon: "Wallet",
    breadcrumbs: [
      { label: "Finance", path: "/finance/invoices" },
      { label: "Balances" },
    ],
  },
  "/finance/transactions": {
    title: "Transactions",
    icon: "ArrowLeftRight",
    breadcrumbs: [
      { label: "Finance", path: "/finance/invoices" },
      { label: "Transactions" },
    ],
  },
  "/app-library": {
    title: "App Library",
    icon: "LayoutGrid",
    breadcrumbs: [{ label: "App Library" }],
  },
  "/themes": {
    title: "Themes",
    icon: "Palette",
    breadcrumbs: [{ label: "Themes" }],
  },
  "/settings": {
    title: "Settings",
    icon: "Settings",
    breadcrumbs: [{ label: "Settings" }],
  },
  "/more": {
    title: "More",
    icon: "CircleEllipsis",
    breadcrumbs: [{ label: "More" }],
  },
};

export function getRouteMeta(pathname: string): RouteMeta {
  return (
    ROUTE_META_MAP[pathname] ?? {
      title: "Chat Bot",
      icon: "Sparkles",
      breadcrumbs: [{ label: "Chat Bot", path: "/chat" }, { label: "New Chat" }],
    }
  );
}
