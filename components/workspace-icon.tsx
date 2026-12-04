import type { ReactNode } from "react";

type WorkspaceIconName = "projects" | "archive" | "library" | "journal";

const iconPaths: Record<WorkspaceIconName, ReactNode> = {
  projects: <><rect x="3" y="5" width="18" height="15" rx="2.5"/><path d="M8 5V3.5h8V5M3 10h18M9 14h2m2 0h2"/></>,
  archive: <><path d="M4 4h16l1 4H3l1-4Z"/><path d="M4 8v11.5A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5V8M9 12h6m-5 3h4"/></>,
  library: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5v-12Z"/><path d="M4 6h16M8 10h8m-8 4h8"/></>,
  journal: <><path d="M5 3.5h14A1.5 1.5 0 0 1 20.5 5v15H7a3 3 0 0 1-3-3V5a1.5 1.5 0 0 1 1-1.5Z"/><path d="M7 20a3 3 0 0 1 0-6h13M8 8h8m-8 3h6"/></>
};

export function WorkspaceIcon({ name }: { name: WorkspaceIconName }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{iconPaths[name]}</svg>;
}
