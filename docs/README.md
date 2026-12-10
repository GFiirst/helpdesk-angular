# Helpdesk frontend prototype

A visual and functional reference for building the Angular frontend incrementally against the existing NestJS API. The standalone prototype lives in `prototype/`; the Angular application and its login implementation live in `src/`.

## Open the prototype

Open [prototype/index.html](prototype/index.html) directly in a browser. It does not require installation, an internet connection, Angular, or a running API. Alternatively, run this command from the project root:

```bash
python3 -m http.server 8080 --directory docs/prototype
```

Visit `http://localhost:8080`. Stop the server with `Ctrl+C`.

A separate [Brazilian Portuguese copy](prototype-pt-br/index.html) is available in `prototype-pt-br/`. Open its HTML directly or serve that directory instead. Each copy includes its own scripts, styles, and optional Maps configuration.

In **Branches**, click anywhere on a row to open the details dialog and edit its name and address. The list displays names and addresses without Maps links. Creation and editing use one full-address field and a map area with a Google Maps lookup. Without an API key, the lookup opens Google Maps in another tab. To enable the embedded map, set the Maps Embed API browser key in [prototype/config.js](prototype/config.js) and serve over HTTP from an authorized origin. No key is included in the project. Maps integration requires an internet connection; the other screens remain local.

## Try the workflows

1. Explore the overview and open a ticket from the table.
2. Use the **Tickets** filters, including unassigned and overdue tickets. As an agent, open **My work** to see only active tickets assigned to Bruno Lima.
3. Open **New ticket** and select a category, priority, and compatible SLA policy.
4. In the ticket details, assign a team and agent, start work, place the ticket on hold, and record a resolution.
5. Switch the demo role to **Requester**. This role's tickets belong to the fictional Ana Souza. Confirm a resolution or reopen a ticket with a reason.
6. As a **Manager** or **Administrator**, open **Teams → View members**, search available people, and select members to add. Explore categories and SLA policies. In **Users**, create a fictional user or select a row to edit their name, email, and accessible branches; duplicate emails and missing branches are rejected. Branches are available only to administrators.
7. In the sidebar footer, click the profile to edit fictional details in **My profile**, or use the sign-out icon to view login, password recovery, and password reset. Changing the profile's email or password simulates signing in again; no password is stored. Login accepts fictional data and preserves the selected demo role.

All data is fictional and stored only in memory. Reloading restores the examples. The role selector represents the default roles for reviewing screens; it does not implement real authorization. The top banner identifies prototype mode, and the role selector sits in the sidebar. Do not enter real credentials.

## Contents

| File                                                     | Reference                                                       |
| -------------------------------------------------------- | --------------------------------------------------------------- |
| [prototype/index.html](prototype/index.html)             | Navigable, responsive prototype                                 |
| [prototype-pt-br/index.html](prototype-pt-br/index.html) | Brazilian Portuguese copy of the prototype                      |
| [design.md](design.md)                                   | Blue palette, components, screens, accessibility, and UI states |
| [api.md](api.md)                                         | Existing operations, rules, contracts, and integration gaps     |
| [angular-roadmap.md](angular-roadmap.md)                 | Suggested learning and implementation sequence                  |
| [api-evolution.md](api-evolution.md)                     | Planned changes already demonstrated in the prototype           |

## Workflow review

The prototype includes a personal work queue, role selection during user creation, searchable team members without visible UUIDs, team placeholders, and description limits with counters. Branch rows show names and addresses and open the details dialog, which includes editing and Maps lookup. Dialog close buttons have a 48 × 48 px target. Fields and buttons do not show an extra outline on pointer clicks; keyboard focus remains visible. [api-evolution.md](api-evolution.md) distinguishes planned contracts from the existing NestJS implementation.

## Reference and limitations

The API was inspected in `/home/giorno/Área de trabalho/projetos/helpdesk-nestjs` on December 2, 2026. References included `docs/openapi.yaml`, `docs/system-flow.md`, and the authentication, ticket, and catalog controllers, DTOs, and services. Implemented backend behavior takes precedence over UI proposals.

The prototype covers screen composition and simulates the main workflows, including forms, filters, transitions, and internal notes. It does not make API requests, upload or download files, or send email. It does not reproduce transactions, server pagination, session renewal, or complete SLA calculations. Example deadlines and attachments are identified in the UI; the actual rules are in [api.md](api.md).

The current API has no global metrics, reports, notifications, or historical charts. Prototype cards summarize only the visible fictional dataset. A connected implementation can use `totalItems` from filtered queries for current counts, respecting the authorized scope, without inventing a dashboard endpoint.

## Verification scope

The original prototype interactions were checked in a simulated DOM with JSDOM: screens for all four roles, filters and pagination, creation, assignment, transitions, conversation, catalogs, and authentication forms. Checks also covered the personal work list, searchable member selection, user creation roles, and description limits. JavaScript syntax, CSS parsing, escaping, labels, IDs, and ARIA references were checked. These checks do not constitute a full accessibility audit. Browser appearance was not reviewed in that environment; inspect layout, scrolling, focus, and responsiveness when opening the HTML.
