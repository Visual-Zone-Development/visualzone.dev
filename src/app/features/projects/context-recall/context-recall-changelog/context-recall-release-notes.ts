import { ReleaseNote } from '../../../../shared/models/release-note.model';

/** Context Recall's release notes, newest first, matching CHANGELOG.md in tmorren/context-recall. */
export const CONTEXT_RECALL_RELEASE_NOTES: ReleaseNote[] = [
  {
    version: "v0.0.3",
    date: "2026-02-24",
    fixed: [
      "Edit form label display issue",
      "Terminal focus behavior when switching profiles",
    ],
  },
  {
    version: "v0.0.2",
    date: "2025-12-22",
    fixed: [
      "Untracked files no longer included in git stash operations",
    ],
  },
  {
    version: "v0.0.1",
    date: "2025-12-15",
    added: [
      "Task profiles — save and restore named workspace snapshots",
      "Seamless task switching with full state restoration",
      "Git integration — automatic stash / restore on profile switch",
      "Automation modes: manual, prompt, and automatic",
      "Profile configuration: rename, edit, reorder",
      "Tree view sidebar panel",
      "Status bar indicator showing active profile",
      "Full command palette support",
    ],
  },
];
