import { ReleaseNote } from '../../../../shared/models/release-note.model';

/** GitFlex's release notes, newest first, matching the extension's own changelog. The newest version also feeds the home page card and spotlight. */
export const GITFLEX_RELEASE_NOTES: ReleaseNote[] = [
  {
    version: "v6.7.0",
    date: "2026-12-30",
    added: [
      "**Comment and resolve:** A second button in the reply box of a review thread posts your reply and resolves the conversation in one press, with Undo to reopen it. Switched off while you have a review pending.",
    ],
  },
  {
    version: "v6.6.0",
    date: "2026-12-18",
    added: [
      "**Your review:** On a pull request, the top bar counts your pending review comments (which nobody else sees until you submit), links the count to Files changed to finish the review, steps through unresolved threads with ‹ and ›, and the browser asks before you close the tab with comments pending.",
      "**Autolinks:** Ticket codes such as PAY-482 become links in titles, lists and comments, from rules you write in the popup (prefix, address with <num>, and which repositories). Codes with no rule stay plain text.",
      "**Absolute dates:** Dates and times instead of \"2 months ago\", with the relative time on hover. Off until you turn it on.",
      "**Default list order:** A repository's Issues and Pull requests tabs open sorted by recently updated or most commented. Off until you turn it on.",
      "**Notification states:** Open, Draft, Merged and Closed badges in your inbox, an Open only filter, and one button to mark every closed and merged thread as done. Needs a token.",
      "**Mute bots:** Bot comments fold to one line with their first words; Show opens them.",
      "**Hide push banners:** \"had recent pushes\" banners for branches matching your patterns (dependabot/* and renovate/* to start) are hidden, with a line saying how many and Show.",
    ],
    changed: [
      "**Popup:** A new \"Around GitHub\" card holds a switch for each new page feature, and the Top bar settings have a switch for Your review.",
    ],
  },
  {
    version: "v6.5.0",
    date: "2026-12-17",
    added: [
      "**Undo for labels:** Removing a label shows “Removed “label”” with Undo for 8 seconds, which puts the label back.",
      "**Shift+click ×:** Removes that label from every selected row in an issue or pull request list or a project table, with one Undo for all of them.",
      "**× on list rows:** Labels in issue and pull request lists and in project tables get a × too, shown when you hover the row or tab to it.",
      "**Edit labels on many items:** Select rows in an issue or pull request list and open the GitFlex menu beside GitHub's toolbar. Set each label to Add, Remove or Keep, check the preview of which items gain or lose which labels, then apply; Undo reverses the whole batch. Also in the bulk menus on parent issues and project columns.",
    ],
    changed: [
      "**Extension name:** Now \"GitFlex - UX Enhancements for GitHub\", with a shorter description, for clearer positioning in the Chrome Web Store.",
    ],
    fixed: [
      "**Label remover:** A label that was already removed (for example in another tab) no longer shows “couldn't be removed”: it counts as removed.",
      "**Label remover:** The label stays on screen, dimmed, until GitHub confirms, instead of vanishing and coming back when the request fails. A failure stays put and says why (such as “token lacks access to owner/repo”), with Retry.",
      "**Label remover:** The × only shows in repositories where you can change labels (triage access or more).",
      "**Bulk actions:** Work on pull requests as well as issues.",
      "**Last activity:** Issues and pull requests without comments show when they were opened and by whom, instead of loading forever.",
    ],
  },
  {
    version: "v6.4.2",
    date: "2026-12-16",
    changed: [
      "**Issue creator:** Removed the Project picker. It only listed classic projects, which GitHub has retired, and the choice was never applied. Removed the disabled image upload and console log code.",
      "**Code cleanup:** Removed about 2,400 lines of unused code (unused modules, duplicate settings scripts and listeners).",
      "**New look for the popup:** A cleaner dark design with the Mona Sans typeface. Features are grouped into cards, each with a short description, so the \"?\" tooltips are gone. The tabs are now Features, Accounts and About; a footer shows which account's token is in use and the issue creator's shortcut; features that need a token say so.",
      "**New look on GitHub:** Top bar sections have small uppercase labels and dividers. The comment count has a comment icon, mentions of you are blue, participant avatars are larger, and Last activity shows a coloured dot with when and by whom. The Copy button matches GitHub's own buttons, with its options in a menu under a chevron. PR age tags are outlined with a clock icon. All of it follows GitHub's light and dark themes.",
    ],
    fixed: [
      "**Settings:** Turning off Parent Issue Breadcrumbs now sticks (the setting was saved under a misspelt name), and Tab to Indent is off until you turn it on, as the popup shows.",
      "**Top bar:** Turning it off now hides it in project item panes and the issues dashboard flyout too, and it stays hidden when you open another item.",
      "**Bulk actions:** Assign now adds people instead of replacing the existing assignees, and assign, label and close act on each issue in its own repository when a list mixes repositories.",
      "**Comment toolbar:** Buttons now write into the comment box they sit above (not the first box on the page), and GitHub sees the change, so the Comment button enables and the text isn't lost.",
      "**Split preview:** HTML typed into a comment shows as text in the preview instead of being run, and fenced code blocks render whole.",
      "**Parent issues:** Parents with more than 30 sub-issues show all of them; sub-issue counts come from GitHub's own summary; projects owned by a user (not an organization) load their fields.",
      "**Last activity:** Keeps updating after the setting is turned off and on again.",
      "**Label remover:** On project boards, removes the label from the issue open in the pane, not from the first issue on the board.",
      "**Copy title as link:** Titles with < or & copy correctly, and \"Copied\" only shows when the copy worked.",
      "**GitHub requests:** Answers that come back with some data and some errors are used instead of dropped. The background script only relays requests to api.github.com, and no longer injects a second copy of the issue creator on github.com.",
      "**Escaping:** User names and label names in the bulk assign and label lists show as text.",
      "**PR list age labels:** Only run on pull request lists, and show again on GitHub's new pull requests list.",
      "**Issues dashboard:** The top bar and Copy button show again in the side panel.",
      "**Long issues:** Last activity shows the newest comment even when its author isn't in GitHub's sidebar. The comment count is the full one with a token, and shows a \"+\" without one when GitHub hasn't loaded every comment.",
      "**Top bar position:** Back above the title on issue pages instead of below the description, and visible again in project item panes.",
      "**Copy menu:** Escape closes it.",
      "**Pull request comment count:** Matches the number on GitHub's Conversation tab.",
      "**Mentions:** Comments that mention you are counted again on issue pages.",
      "**Comment links and Open All:** The copy link button on each comment, and Open All on project groups, show again.",
      "**Project boards:** Each column has one button with the GitFlex logo beside GitHub's own, with a menu to open, assign, label or close everything in the column. It says how many items it covers, and empty columns don't show it. The button no longer goes missing on some page loads, or after you switch views.",
      "**Bulk actions on projects:** Act on the items a group or column has now, not the ones it had when the page loaded.",
      "**Popup:** The Create Issue button turns on as soon as you add a GitHub account, and off when you remove the last one, without reopening the popup.",
    ],
  },
  {
    version: "v6.4.1",
    date: "2026-12-16",
    fixed: [
      "**Copy Link button:** Now shows wherever an issue is opened: from the repo issues list, from a sub-issue, in the issues dashboard flyout and in project item panes, including after switching, closing and reopening items.",
      "**Copy Link button:** Copies the issue's own link (github.com/owner/repo/issues/N) from the issues dashboard flyout, instead of the dashboard's URL, and always copies the issue currently on screen.",
    ],
  },
  {
    version: "v6.4.0",
    date: "2026-02-06",
    added: [
      "**Recursive Field Sums:** Project board sections grouped by parent issue now display recursive sums for all numeric fields (estimates, story points, hours, etc.). The feature uses batched GraphQL queries to efficiently calculate totals across all nested sub-issues, replacing GitHub's native field pills with accurate recursive values.",
    ],
    changed: [
      "**Nested Progress Indicator:** Added loading indicator (⏳) when calculating recursive progress to provide visual feedback during data fetching",
      "**Performance Optimization:** Improved field estimate calculations with batched GraphQL API calls, reducing individual requests from one-per-issue to one-per-10-issues",
    ],
  },
  {
    version: "v6.3.0",
    date: "2026-01-29",
    added: [
      "**Copy Title as Link:** Added new option to the Copy Split Button that creates clickable HTML links when pasted into Microsoft Teams. The link shows the issue/PR title with number and is fully clickable in Teams chat.",
      "**Sub-issue PR Status Colorization:** Pull request icons in sub-issue lists are now automatically colorized based on their state - purple for merged, green for open, red for closed, and orange for mixed states. Supports nested sub-issues and fetches data efficiently via GraphQL API. Requires GitHub PAT.",
    ],
  },
  {
    version: "v6.2.2",
    date: "2025-12-24",
    changed: [
      "**Extension Name:** Updated from \"GitFlex\" to \"GitFlex for GitHub\" for improved Chrome Web Store discoverability",
    ],
    fixed: [
      "**Topbar:** Fixed issue where the topbar would show on the files changed pages for PRs",
    ],
  },
  {
    version: "v6.2.1",
    date: "2025-12-16",
    changed: [
      "**Copy Link with Title:** Improved title formatting by removing GitHub's extra metadata (issue/PR numbers and repo info)",
    ],
    fixed: [
      "**Global Issue Creator:** Fixed assignee text appearing too dark in the modal by ensuring proper color contrast",
    ],
  },
  {
    version: "v6.2.0",
    date: "2025-12-15",
    added: [
      {
        text: "**Parent Issue Breadcrumbs:** Visual breadcrumb navigation for parent issue hierarchies",
        details: [
          "Shows full parent chain with clickable links",
          "Displays truncated issue titles for better readability",
          "Works in both regular issue pages and issue panes (modal view)",
          "Automatically hides for single-level parent relationships",
          "Positioned consistently with top bar for unified UI",
          "Toggle on/off in Advanced Settings",
        ],
      },
    ],
    changed: [
      "**Debug Logging:** Removed verbose testing logs for cleaner production experience",
      "**Domain Addition Flow:** Improved UX by showing domain in list before permission dialog",
    ],
    fixed: [
      "**Global Issue Creator:** Resolved modal closing issues preventing user interaction",
      "**Concurrent Modal Creation:** Added protection against duplicate modal instances",
      {
        text: "**Domain Permissions:** Fixed sync issues between extension storage and Chrome permissions",
        details: [
          "Automatic cleanup of orphaned permissions on popup load",
          "Proper permission revocation when domains are removed",
          "Improved permission verification workflow",
        ],
      },
      "**CORS Error Suppression:** Silenced expected GitHub Projects API CORS errors to reduce console noise",
      "**Top Bar in Panes:** Fixed top bar not loading in issue panes on issue pages",
    ],
  },
  {
    version: "v6.1.0",
    date: "2025-12-11",
    added: [
      {
        text: "**Cross-Domain Global Issue Creator:** Enable the Global Issue Creator on any website beyond GitHub",
        details: [
          "Add custom domains through the Authentication tab",
          "Works on localhost and local development servers (127.0.0.1)",
          "Granular permission control - grant access per domain",
          "Automatic content script injection on permitted domains",
          "Visual domain management UI with easy removal",
          "Secure permission model with explicit user consent",
          "Keyboard shortcut (Ctrl+Shift+K) works on all permitted domains",
        ],
      },
    ],
    changed: [
      "**Permissions Model:** Added `scripting` permission for dynamic content script injection on user-approved domains",
      "**Optional Permissions:** Added optional host permissions for HTTPS/HTTP domains and localhost",
      "**Security Improvements:** Removed development console logs from background worker for cleaner production code",
    ],
    fixed: [
      "Improved PAT security implementation with comprehensive audit",
      "Enhanced error handling for permission grants and script injection",
    ],
  },
  {
    version: "v6.0.1",
    date: "2025-12-08",
    changed: [
      "**Icon Optimization:** Reduced extension icon file size by ~98% (from 772KB to 13KB) for faster loading",
      "**Package Script:** Enhanced packaging script with better validation and error handling",
      "**Global Issue Creator:** Temporarily disabled image upload functionality due to CORS limitations. Feature will be re-enabled in a future release with improved implementation",
    ],
  },
  {
    version: "v6.0.0",
    date: "2025-12-07",
    added: [
      {
        text: "**Global Issue Creator:** Create GitHub issues from anywhere with keyboard shortcut (Ctrl+Shift+K / Cmd+Shift+K)",
        details: [
          "Repository selector with search functionality",
          "Issue template support with automatic loading",
          "Label, assignee, milestone, and project selectors",
          "Image upload with drag-and-drop support",
          "Option to attach console logs and error messages",
          "Option to append current URL to issue body",
          "Remembers last used repository",
          "Automatic XSS protection and input sanitization",
          "Requires GitHub Personal Access Token (PAT)",
        ],
      },
      {
        text: "**Multiple GitHub Account Support:** Add and switch between multiple GitHub accounts",
        details: [
          "Account switcher UI in Authentication tab",
          "Add multiple Personal Access Tokens",
          "Switch between accounts with one click",
          "Each account displays GitHub username after validation",
          "Delete accounts individually",
          "Active account highlighted in switcher",
        ],
      },
    ],
    fixed: [
      "Fixed color parsing bug in `getContrastColor` function",
      "Fixed XSS vulnerabilities in issue creator input handling",
      "Improved logging system with proper module prefixes",
      "Fixed deprecated method usage in issue creator",
    ],
  },
  {
    version: "v5.0.0",
    date: "2025-11-30",
    added: [
      {
        text: "**Recursive Sub-Issue Progress Indicator:** Track completion across all nested levels of sub-issues",
        details: [
          "Displays below GitHub's native progress bar on parent issues",
          "Includes sub-issues of sub-issues (nested tracking)",
          "Shows comprehensive count: \"X nested issues (Y completed)\"",
          "Expandable details showing direct vs. nested sub-issue breakdown",
          "Works on both issue pages and project boards",
          "Toggle in Parent Issue Settings to enable/disable",
          "Requires GitHub Personal Access Token (PAT)",
        ],
      },
      "**Extension Links:** Added quick access links to GitFlex website and donation page in popup",
    ],
    changed: [
      "Optimized sub-issue data fetching for improved performance with recursive tracking",
    ],
  },
  {
    version: "v4.1.0",
    date: "2025-11-19",
    added: [
      {
        text: "**Sub-Issue Labels Display:** View labels on sub-issues within parent issue pages",
        details: [
          "Single label: Displays the label with proper GitHub styling",
          "Multiple labels: Shows a compact \"X labels\" pill with hover tooltip",
          "Theme-aware styling: Automatically adapts to light and dark GitHub themes",
          "Requires GitHub Personal Access Token (PAT)",
        ],
      },
    ],
    changed: [
      "Label remover buttons now only appear when a PAT is configured",
      "Improved last activity pills to use unified pill utility for consistent styling",
    ],
  },
  {
    version: "v4.0.0",
    date: "2025-11-17",
    added: [
      {
        text: "**Parent Issue Enhancements:** Advanced management tools for issues with sub-issues",
        details: [
          "Bulk Actions Dropdown: Assign users, add labels, or close all sub-issues at once",
          "Last Activity Pills: Color-coded indicators showing when each sub-issue was last updated",
          "Progress Tracking: Real-time progress bars for long-running bulk operations",
          "Rate Limiting Protection: Built-in delays to prevent GitHub API rate limiting",
        ],
      },
      "New Parent Issue Settings page for granular feature control",
    ],
    fixed: [
      "Fixed topbar loading issues on issue and PR pages",
      "Fixed navigation to project pages from various contexts",
      "Fixed topbar visibility and initialization timing",
    ],
  },
  {
    version: "v3.0.0",
    date: "2025-11-13",
    added: [
      "New Comment Actions Bar: Add additional formatting options and functionality to PR/issue comments",
    ],
    changed: [
      "Improved top bar section flashing on project pages",
      "Improved participants section alignment and theme compatibility",
      "Updated button styles and background color consistency",
    ],
    fixed: [
      "Fixed participants section alignment issues",
    ],
  },
  {
    version: "v2.1.0",
    date: "2025-11-11",
    added: [
      "Added split view support for GitHub Issues (create new, edit existing, and comment forms)",
      "Added skeleton loading states for better perceived performance",
      "Added reusable section utility for consistent topbar styling",
    ],
    changed: [
      "Improved topbar section ordering and consistency",
      "Enhanced CSS organization with separate stylesheets for each component",
      "Refactored section utilities for better code reuse",
    ],
    fixed: [
      "Fixed last activity parsing to capture all timeline events correctly",
      "Fixed topbar showing in dropdowns on project pages",
      "Fixed related issues trying to load continuously",
      "Fixed skeleton loading for disabled sections",
    ],
  },
  {
    version: "v2.0.0",
    date: "2025-11-04",
    added: [
      "Added one-click label removal from PRs and Issues",
      "Added an \"Open All\" button to sections in the project view",
      "Added Related Issues/PRs to topbar",
      "Added tab to indent option",
      "Added new tab in the settings popup for setting a PAT",
      "Added a new tab in the settings popup for viewing the features list and changelog",
    ],
    changed: [
      "Improved performance of top bar rendering",
      "Added more settings options to choose which features you want to enable",
    ],
    fixed: [
      "Fix quick mention placement when using split view",
    ],
  },
  {
    version: "v1.1.0",
    date: "2025-10-31",
    added: [
      "Added settings for enabling/disabling the topbar to PR day indicators",
      "Added a copy button in the header of comments for the link to the comment",
    ],
    changed: [
      "Fix issue where using the back button could cause duplicate top bars",
      "Moved split view button next to Write and Preview tabs",
      "Added split view button to new PR page",
      "Added split view button to comments on PR pages",
    ],
    fixed: [
      "Fix issue with top bar not respecting theme color",
      "Fix issue with \"Copy gh checkout\" not working properly",
      "Fix issue where using the back button could cause duplicate top bars",
    ],
  },
  {
    version: "v1.0.0",
    date: "2025-10-25",
    added: [
      "PR age warning tags for pull requests",
      "Customizable age thresholds (orange and red warnings)",
      "Toast notifications for user feedback",
      "Settings popup for configuration",
      "Top bar with activity indicators",
      "Participant mentions and tracking",
      "Split preview for comparing changes",
      "Quick mention buttons",
    ],
  },
];
