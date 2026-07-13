export type NavItem = { title: string; slug: string };
export type NavSection = { title: string; label: string; items: NavItem[] };

export const DOCS_NAV: NavSection[] = [
  {
    title: "Getting started",
    label: "start",
    items: [
      { title: "Installation", slug: "getting-started/installation" },
      { title: "Quickstart", slug: "getting-started/quickstart" },
      { title: "Local setup", slug: "getting-started/local-setup" },
      { title: "CI integration", slug: "getting-started/ci" },
    ],
  },
  {
    title: "Guides",
    label: "guides",
    items: [
      { title: "Schedulers & log formats", slug: "guides/schedulers" },
      { title: "Diagnoses", slug: "guides/diagnoses" },
      { title: "Patches", slug: "guides/patches" },
      { title: "Model backends", slug: "guides/models" },
    ],
  },
  {
    title: "API reference",
    label: "reference",
    items: [{ title: "diagnose_run, Diagnosis, ConfigPatch", slug: "api" }],
  },
];

export const ALL_ITEMS: NavItem[] = DOCS_NAV.flatMap((s) => s.items);

export function neighbors(slug: string): { prev?: NavItem; next?: NavItem } {
  const idx = ALL_ITEMS.findIndex((i) => i.slug === slug);
  if (idx === -1) return {};
  return { prev: ALL_ITEMS[idx - 1], next: ALL_ITEMS[idx + 1] };
}
