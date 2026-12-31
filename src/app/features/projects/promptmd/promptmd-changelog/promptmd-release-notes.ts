import { ReleaseNote } from '../../../../shared/models/release-note.model';

/** PromptMD's release notes, newest first. */
export const PROMPTMD_RELEASE_NOTES: ReleaseNote[] = [
  {
    version: "v1.1.0",
    date: "2026-01-13",
    fixed: [
      "Enter key not creating new lines in the prompt editor",
    ],
  },
  {
    version: "v1.0.0",
    date: "2026-01-10",
    added: [
      "Markdown toolbar with one-click formatting buttons",
      "Enter key creates a new line instead of submitting",
      "Tab to indent inside code blocks and lists",
      "Live preview panel for rendered markdown",
      "Smart list continuation on Enter",
      "Keyboard shortcuts: Ctrl+B (bold), Ctrl+I (italic)",
    ],
  },
];
