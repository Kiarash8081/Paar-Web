import {
  Building2,
  CircuitBoard,
  ClipboardList,
  LayoutDashboard,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import type { MessageKey } from "@/lib/i18n/dictionary";

export interface NavItem {
  href: string;
  labelKey: MessageKey;
  icon: LucideIcon;
}

export const siteNavItems = [
  { href: "/", labelKey: "nav.home" },
  { href: "/boards", labelKey: "nav.boards" },
  { href: "/requests/new", labelKey: "nav.request" },
  { href: "/about", labelKey: "nav.about" },
] as const satisfies readonly { href: string; labelKey: MessageKey }[];

export const appNavItems: NavItem[] = [
  { href: "/dashboard", labelKey: "nav.dashboard", icon: LayoutDashboard },
  { href: "/requests", labelKey: "nav.myRequests", icon: ClipboardList },
  { href: "/boards", labelKey: "nav.boards", icon: CircuitBoard },
  { href: "/dashboard/complexes", labelKey: "nav.complexes", icon: Building2 },
  { href: "/dashboard/profile", labelKey: "nav.profile", icon: UserRound },
];
