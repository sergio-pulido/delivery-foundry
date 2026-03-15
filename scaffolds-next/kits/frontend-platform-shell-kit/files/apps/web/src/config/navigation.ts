export type NavItem = {
  label: string;
  href: string;
};

export const primaryNav: NavItem[] = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "{{workspaceLabel}}", href: "/workspace" },
];

export const accountNav: NavItem[] = [
  { label: "Profile", href: "/account/profile" },
  { label: "Security", href: "/account/security" },
  { label: "Preferences", href: "/account/preferences" },
];
