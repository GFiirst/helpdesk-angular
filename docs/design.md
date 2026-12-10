# Visual direction and screens

## Identity

Working name: **Helpdesk**. A light interface with navy navigation, blue actions, and very light blue surfaces. Visual priorities are finding a ticket, understanding its status, and identifying the next action.

The prototype uses a text wordmark without a logo. The Angular logo is optional for a future project presentation; it is not required for the product identity.

## Palette

These values match the tokens in `prototype/styles.css`. The Angular theme uses the corresponding `--color-*` tokens in `src/styles.css`.

| Token                    | Color                 | Purpose                                   |
| ------------------------ | --------------------- | ----------------------------------------- |
| `--navy`                 | `#102C54`             | Navigation, headings, and emphasized text |
| `--primary`              | `#1D4ED8`             | Primary buttons, links, and focus         |
| `--primary-hover`        | `#1E40AF`             | Primary-action interaction                |
| `--blue-soft`            | `#EAF1FF`             | Selection and informational messages      |
| `--sky`                  | `#38BDF8`             | Decorative accents on dark blue           |
| `--canvas`               | `#F3F6FC`             | Application background                    |
| `--surface`              | `#FFFFFF`             | Forms, tables, and panels                 |
| `--text`                 | `#20324D`             | Primary text                              |
| `--muted`                | `#52647D`             | Secondary text                            |
| `--border`               | `#DCE4F0`             | Dividers and borders                      |
| `--success` / background | `#166534` / `#DCFCE7` | Resolved and closed states                |
| `--warning` / background | `#854D0E` / `#FEF3C7` | Hold and attention states                 |
| `--danger` / background  | `#991B1B` / `#FEE2E2` | Overdue, cancellation, and errors         |

Green, amber, and red are complementary semantic colors. Every status has a text label; color is never the only explanation. The listed normal-text combinations exceed a 4.5:1 contrast ratio. Decorative sky blue is not used as text on white.

## Composition

- Sidebar navigation contains the overview, tickets, and authorized administration pages. Its height is limited to the available viewport; the menu scrolls when needed and the main content scrolls independently. Profile and sign-out controls remain in the sidebar footer. The demo role selector sits below the wordmark. There is no global header above the content.
- Maximum content width is 1440 px, spacing follows a 4 px scale, and panel radii range from 12 to 18 px. Use Tailwind's numeric spacing and sizing utilities in Angular templates; use rem-based values for custom typography and breakpoints.
- Use system fonts without an external download. Body text is 16 px, labels 14 px, and metadata 13 px; headings range from 24 to 38 px.
- The primary button represents the next workflow action. Secondary actions have borders; destructive actions use red text and require confirmation with a reason.
- On narrow screens, navigation becomes a horizontally scrollable strip, and forms and details use one column. Tables retain their columns through horizontal scrolling.
- Fields, buttons, and links do not receive an extra outline on pointer clicks, while keyboard navigation keeps visible focus. Use semantic links and buttons, associated labels, live-region feedback, dialogs with initial focus and Escape dismissal, and reduced-motion support.

## Screen map

The Angular login route is `/login`. Other application routes below are suggested targets for future implementation. The standalone prototype uses hash routes for local navigation.

| Screen / route       | Content and behavior                                                                                                                         |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `/login`             | Email, password, and recovery. No public registration.                                                                                       |
| `/forgot-password`   | Email and a generic confirmation response.                                                                                                   |
| `/reset-password`    | Emailed token and a new password; sign in again after success.                                                                               |
| `/overview`          | Current visible-ticket summary, shortcuts, and recent tickets.                                                                               |
| `/tickets`           | Search, status, priority, branch, unassigned, overdue, and pagination. The server enforces scope.                                            |
| `/my-work`           | Personal active-ticket list assigned to the authenticated user; support roles only.                                                          |
| `/tickets/new`       | Title, description, branch, category, optional team, priority, optional SLA, and related ticket. Alternate requesters require authorization. |
| `/tickets/:id`       | Description, conversation, attachments, history, SLA pauses, and status/assignment panel. Actions depend on status and access.               |
| `/support-teams`     | Name, description, active state, creation/editing, and team members.                                                                         |
| `/ticket-categories` | Name, description, parent category, default team, and active state.                                                                          |
| `/sla-policies`      | Name, priority, elapsed resolution minutes, and active state.                                                                                |
| `/users`             | Users list with a New user button; select a row to edit name, email, and accessible branches. Prototype interactions only; Angular currently has a title placeholder. |
| `/branches`          | Full-row name/address links; details, map, and editing in one dialog. Administration depends on access.                                      |

## Dialogs and branch locations

**My profile** opens from the sidebar footer. It contains full name, email, optional new password, confirmation, and a Save details button; a read-only roles section; and a Close button in the footer. Password confirmation is disabled until a new password is entered. Name changes update the sidebar; email/password changes require signing in again. Roles cannot be edited through self-service. Fields collapse to one column on small screens, while the sidebar account controls remain accessible.

All dialogs use a 48 × 48 px close button with a 32 px X and an accessible name. Pointer clicks do not leave a blue focus outline; Tab still identifies the active control.

The branch dialog contains name, one full-address field, a map area, and Cancel/Create actions. Address length is limited to 500 characters. The map area starts empty. An entered address enables Google Maps lookup; an embedded preview depends on the key in `prototype/config.js`. Branch rows display names and addresses and open the same dialog populated with data and a Save changes button. Maps links do not appear in the table. Cancel/close discards unsaved changes. Example addresses are fictional.

## Workflow review

- `/my-work` contains only tickets assigned to the signed-in person in open, in-progress, and on-hold states. It excludes resolved and terminal tickets. This is a personal work list, not a general team queue.
- `/support-teams`: the member dialog shows current members on the left and eligible people on the right, with name/email search and multiple selection. It does not display user UUIDs.
- `/users`: both prototypes list fictional users, provide a New user dialog, and open editing from a row or its name button. Editing updates name, email, and branch associations in memory; roles are read-only while editing. Managers can manage requesters and agents; administrators can manage all roles. Creation requires an initial password and at least one branch, but never stores the password. Angular currently provides navigation and a title only; no listing or editing API is connected.
- Ticket descriptions allow up to 5,000 characters; team/category descriptions up to 1,000. Creation and editing show limits and counters.
- Team creation fields include example placeholders and retain visible labels.
- Agents may create tickets for themselves. Requester and assigned agent are independent relationships.

Contract changes are **planned** and described in [api-evolution.md](api-evolution.md). The prototype demonstrates the future workflows; the backend remains on the current contract.

In ticket tables, the entire row opens details, including the number, status, priority, agent, and SLA cells. This applies to Tickets, My work, and recent tickets on the overview. The title remains a link for keyboard navigation and opening in another tab.

## Ticket details

The header contains number, title, and status. The left side contains the description and tabs for conversation, attachments, history, and pauses. The right side contains priority, branch, category, team, agent, and SLA. Available actions follow the current status:

| Status             | Support actions                                                              | Ticket requester actions                                                             |
| ------------------ | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Open               | Assign, start with a valid team and agent, edit, change priority, cancel     | Edit, comment, attach, cancel                                                        |
| In progress        | Hold, resolve, transfer, edit, change priority, cancel                       | Comment, attach, cancel                                                              |
| On hold            | Resume, change hold reason, resolve, transfer, edit, change priority, cancel | Reply, attach, cancel                                                                |
| Resolved           | Reopen with a reason, adjust details/assignment where authorized             | Confirm resolution, reopen with a reason, comment/attach without automatic reopening |
| Closed / cancelled | View and create a related request                                            | View and create a related request                                                    |

The prototype simplifies secondary actions and simulates an operator with access to the demonstrated dataset. The server always decides whether a specific action is allowed. Manual resolution confirmation is exclusive to the requester, including for administrators.

Internal notes use an amber block labeled **Internal note · support only**. They never appear for the requester role. Internal file uploads must be associated with an internal comment; marking a file separately is insufficient.

SLA displays distinct states: **No SLA**, **On time**, **Overdue**, **Paused — awaiting requester**, and **Resolution recorded — awaiting confirmation**. Do not use a progress bar suggesting a percentage of completed work.

## States for the connected implementation

| Situation              | Expected interface                                                                                 |
| ---------------------- | -------------------------------------------------------------------------------------------------- |
| Loading                | Table/panel skeleton and disabled submission actions during the operation.                         |
| Empty list             | “No tickets found”, clear filters, and create a ticket if permitted. Implemented in the prototype. |
| Success                | Text confirmation and update from the returned entity. Simulated in the prototype.                 |
| Validation             | Message near the field, preserving entered values; accessible summary where needed.                |
| Expired session        | One coordinated renewal attempt; if it fails, show login.                                          |
| Access denied          | 403 page with a way back; hiding controls does not replace authorization.                          |
| Resource unavailable   | 404 page without exposing out-of-scope data.                                                       |
| Operation conflict     | Explain the 409 and reload the ticket before offering another transition.                          |
| Rate limit             | 429 message asking the user to wait; no unlimited automatic retries.                               |
| Network/server failure | Error with retry, preserving the form.                                                             |

Network and session states describe the connected implementation; the standalone prototype does not stage them through fake API calls.
