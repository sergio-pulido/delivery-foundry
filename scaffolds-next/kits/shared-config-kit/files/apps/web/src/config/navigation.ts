export type NavItem = {
  label: string;
  href: string;
  icon?: string;
};

export type NavSection = {
  label: string;
  items: NavItem[];
};

/* ─── Workspace (Platform) Section ─── */
export const workspaceNav: NavSection[] = [
  {
    label: "Product",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: "📊" },
      { label: "Gallery", href: "/gallery", icon: "🎨" },
      { label: "Commerce", href: "/pricing", icon: "💳" },
      { label: "Workspace", href: "/workspace", icon: "🗂️" },
    ],
  },
];

/* ─── Account Section ─── */
export const accountNav: NavSection[] = [
  {
    label: "Account",
    items: [
      { label: "Profile", href: "/profile", icon: "👤" },
      { label: "Security", href: "/security", icon: "🔒" },
      { label: "Preferences", href: "/preferences", icon: "⚙️" },
    ],
  },
];

/* ─── Admin Section ─── */
export const adminNav: NavSection[] = [
  {
    label: "Administration",
    items: [
      { label: "Overview", href: "/admin", icon: "🏢" },
      { label: "Users", href: "/admin/users", icon: "👥" },
      { label: "Roles", href: "/admin/roles", icon: "🛡️" },
      { label: "Settings", href: "/admin/settings", icon: "⚙️" },
    ],
  },
];

/* ─── Legal Section ─── */
export const legalNav: NavSection[] = [
  {
    label: "Legal",
    items: [
      { label: "Overview", href: "/legal", icon: "📜" },
      { label: "Privacy Policy", href: "/legal/privacy", icon: "🔐" },
      { label: "Terms of Service", href: "/legal/terms", icon: "📄" },
      { label: "Cookie Policy", href: "/legal/cookies", icon: "🍪" },
    ],
  },
];

/* ─── Top Nav Links (desktop header) ─── */
export const primaryNav: NavItem[] = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Gallery", href: "/gallery" },
  { label: "Commerce", href: "/pricing" },
];

/* ─── User Menu Items ─── */
export const userMenuItems = {
  sections: [
    { label: "Account Settings", href: "/profile", icon: "👤" },
    { label: "Admin Panel", href: "/admin", icon: "🏢" },
    { label: "Legal", href: "/legal", icon: "📜" },
  ],
};

/* ─── Section resolver ─── */
export type ShellSection = "workspace" | "account" | "admin" | "legal";

export function getNavForSection(section: ShellSection): NavSection[] {
  switch (section) {
    case "workspace":
      return workspaceNav;
    case "account":
      return accountNav;
    case "admin":
      return adminNav;
    case "legal":
      return legalNav;
  }
}
