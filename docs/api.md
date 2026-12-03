# Frontend API contract

Based on a local backend review on December 2, 2026. References: `docs/openapi.yaml`, `docs/system-flow.md`, and the `src/` code in `helpdesk-nestjs`. Default base URL: `http://localhost:4321`, configurable through `PORT`. Swagger is available at `/docs` when `NODE_ENV=development`. The reviewed bootstrap has no `/api` prefix.

## Planned prototype changes

The current contract below describes the existing implementation. The prototype anticipates **My work**, user creation by role under `/user/*`, team member search, description limits, and full branch addresses and editing with a Google Maps lookup inside the details dialog. The future contract is in [api-evolution.md](api-evolution.md). These endpoints and validations still need backend implementation.

Agents (`agent`) can already create their own tickets with `POST /tickets`, as well as handle authorized tickets. Being the requester does not automatically assign the same person as the agent.

## Session and context

The **My profile** dialog and sidebar identity anticipate `GET/PATCH /users/me`, described in [api-evolution.md](api-evolution.md). These endpoints do not yet exist in the backend. Do not send profile updates to `/auth/validate` or use administrative creation endpoints for self-service editing.

| Operation                    | Relevant request/response                                                                                               |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `POST /auth/login`           | `{ email, password }` → `{ expiresAt, userInfo: { id, email, roles } }` and HttpOnly cookies                            |
| `GET /auth/validate`         | `{ id, email, roles }`                                                                                                  |
| `POST /auth/refresh`         | Refresh cookie → `{ expiresAt }` and a new access cookie                                                                |
| `POST /auth/logout`          | Revokes the session and clears cookies; idempotent                                                                      |
| `POST /auth/forgot-password` | `{ email }`; generic confirmation even when the account does not exist; may return 503 if email delivery is unavailable |
| `POST /auth/reset-password`  | `{ token, newPassword }`; password length 5–100 characters; revokes sessions                                            |
| `POST /auth/sign-up`         | `{ name, email, password, branches: UUID[] }`; requires authorization to create a user                                  |

JavaScript must not read the `access_token` and `refresh_token` cookies or copy them into localStorage. Angular API requests must use `withCredentials: true`. The backend enables credentialed CORS with explicit origins in `ORIGIN`; configure the frontend origin there. The standalone prototype does not authenticate or store passwords.

Coordinate renewal to prevent simultaneous refresh calls and retry an eligible request at most once. Do not renew indefinitely or apply renewal to the login and refresh endpoints themselves. Replay mutations only when the 401 occurs before execution; do not retry a POST after an uncertain network timeout.

## Tickets

| Screen/action      | Endpoint                              | Data                                                       |
| ------------------ | ------------------------------------- | ---------------------------------------------------------- |
| List               | `GET /tickets`                        | Filters below and a paginated response                     |
| View               | `GET /tickets/:ticketId`              | Ticket and SLA indicators                                  |
| Create             | `POST /tickets`                       | Required: `title`, `description`, `branchId`               |
| Edit               | `PATCH /tickets/:ticketId`            | Only `title`, `description`, `categoryId` (`null` allowed) |
| Assign/transfer    | `PATCH /tickets/:ticketId/assignment` | `teamId`, `assignedToId`; `null` removes the assignment    |
| Change priority    | `POST /tickets/:ticketId/priority`    | `{ priority, reason }`                                     |
| Start              | `POST /tickets/:ticketId/start`       | No body; requires a valid team and agent                   |
| Hold               | `POST /tickets/:ticketId/wait`        | `{ pendingReason, reason }`                                |
| Resume             | `POST /tickets/:ticketId/resume`      | No body                                                    |
| Resolve            | `POST /tickets/:ticketId/resolve`     | `{ resolution }`                                           |
| Reopen             | `POST /tickets/:ticketId/reopen`      | `{ reason }`; requires a valid assignment                  |
| Confirm resolution | `POST /tickets/:ticketId/close`       | No body; requester only                                    |
| Cancel             | `POST /tickets/:ticketId/cancel`      | `{ reason }`                                               |

Optional creation fields: `requesterId`, `categoryId`, `teamId`, `priority`, `relatedTicketId`, `slaPolicyId`. Titles contain 1–200 characters; descriptions must not be empty. Identifiers are UUIDs; the human-readable ticket number is `number`, separate from `id`. Creating for someone else requires `ticket_on_behalf` and checks branch membership. The default initial priority is `medium`. Creation accepts priority and SLA without requiring the permission used for later priority changes. The policy must be active and match the initial priority. The authenticated user is the default requester.

Actual list filters: `search` (title, description, or number), `status`, `priority`, `teamId`, `assignedToId`, `requesterId`, `branchId`, `categoryId`, `unassigned`, `isOverdue`, `createdFrom`, `createdTo`, `page`, `pageSize`. Dates use ISO format; query booleans use `true`/`false`. Ordering is fixed to creation descending, then ID descending; there is no arbitrary sorting parameter. The prototype implements a visual subset of these filters.

Ticket, comment, attachment, history, pause, and catalog lists use:

```json
{
  "items": [],
  "page": 1,
  "pageSize": 20,
  "totalItems": 0,
  "totalPages": 0
}
```

`page` starts at 1; `pageSize` defaults to 20 and has a maximum of 100. The branch list is an exception and returns an array. Do not calculate the entire queue size from the first page's `items.length`.

Ticket data contains relationship IDs rather than complete requester, category, and agent objects. Resolve category and team names from catalogs, and member names through the team lookup. Prototype names and avatars are fictional presentation data; do not assume the response already provides them.

## States and rules

| API value     | Label       |
| ------------- | ----------- |
| `open`        | Open        |
| `in_progress` | In progress |
| `pending`     | On hold     |
| `resolved`    | Resolved    |
| `closed`      | Closed      |
| `cancelled`   | Cancelled   |

Priorities: `low`, `medium`, `high`, `critical`. Hold reasons: `awaiting_requester`, `awaiting_supplier`, `scheduled_work`.

- Status is not editable through a generic PATCH. Call the corresponding operation and render the returned entity.
- Assignment and starting work are separate steps. Do not start without a valid agent. Removing an agent while in progress or on hold returns the ticket to `open`.
- Requesters edit title, description, and category only in `open`; authorized support staff can edit in nonterminal states.
- A hold reason can change while the ticket remains `pending`. A public requester reply during `awaiting_requester` automatically resumes work.
- Resolution creates a public message and sets `resolvedAt`. A regular message in `resolved` does not reopen the ticket; use `/reopen`.
- Only the requester manually confirms resolution. Automatic closure depends on `TICKET_AUTO_CLOSE_HOURS`; the default, 0, disables it. Do not invent a fixed UI deadline.
- `closed` and `cancelled` are read-only. A new request can reference `relatedTicketId`.
- Reasons for reopening, cancellation, hold, and priority changes are required; `reason` has a maximum of 1,000 characters.

## Conversation and files

| Endpoint                                                    | Purpose                                                   |
| ----------------------------------------------------------- | --------------------------------------------------------- |
| `GET/POST /tickets/:ticketId/comments`                      | Read/send `{ content, isInternal? }`                      |
| `GET /tickets/:ticketId/history`                            | Automatic history; optional `eventType` filter            |
| `GET /tickets/:ticketId/sla-pauses`                         | Read-only pause intervals                                 |
| `GET /tickets/:ticketId/attachments`                        | Metadata for accessible files                             |
| `POST /tickets/:ticketId/attachments`                       | Multipart: `file` and optional `commentId`                |
| `GET /tickets/:ticketId/attachments/:attachmentId/download` | Authenticated download; do not use a storage key as a URL |

To attach a file to a message, first create the comment, obtain its ID, and upload the file with `commentId`. These are separate operations. If upload fails, keep the published comment and allow retrying the file. Internal files inherit visibility from the internal comment. The API filters internal notes, files, and events before pagination.

Currently accepted extensions: PDF, PNG, JPG/JPEG, GIF, WEBP, DOCX, XLSX, and TXT, with content/MIME validation. The limit is configurable through `FILE_MAX_BYTES`, defaulting to 10 MiB. Display the environment's limit rather than assuming the default is immutable. Handle 413 (size) and 415 (format).

## SLA

SLA is an elapsed-minute resolution deadline, including weekends. Its duration is copied from the policy when the ticket is created. Later policy or priority changes do not recalculate the existing deadline.

- `slaPolicyId=null`: no SLA and no pauses.
- Only `awaiting_requester` pauses the clock while on hold; supplier and scheduled work do not.
- Resuming closes the pause and extends the deadline by the exact interval.
- Resolving opens an `awaiting_closure` pause. Reopening compensates for that interval without restarting the deadline.
- Closing or cancelling ends the pause without extending the deadline. Resolved and closed tickets use `resolvedAt` to determine whether they were overdue.
- The API calculates `isOverdue`. Use its indicator and pause data; do not infer overdue status solely from `Date.now() > slaDueAt`.
- There is no manual pause editing, business calendar, first-response target, or retroactive policy application.

## Catalogs and user creation

| Resource   | Operations and fields                                                                                                                                           |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Teams      | `GET/POST /support-teams`, `GET/PATCH /support-teams/:id`; `name` up to 120 characters, `description?`, `isActive?`                                             |
| Members    | `GET /support-teams/:id/members`; `PUT/DELETE /support-teams/:id/members/:userId`                                                                               |
| Categories | `GET/POST /ticket-categories`, `GET/PATCH /ticket-categories/:id`; `name` up to 120 characters, `description?`, `parentId?`, `defaultTeamId?`, `isActive?`      |
| Policies   | `GET/POST /sla-policies`, `GET/PATCH /sla-policies/:id`; `name` up to 120 characters, `priority`, integer `resolutionMinutes` from 1 to 2147483647, `isActive?` |
| Branches   | Public `GET /branches`, administrative `GET /branches/all` and `POST /branches/create`; creation `{ name }` up to 200 characters                                |
| Users      | Authorized creation only through `POST /auth/sign-up`; `name` up to 200 characters, `email` up to 255, `password` 5–100, `branches` with at least one UUID v4   |

Paginated catalogs accept `isActive`; policies also accept `priority`. Regular users query active entries; the corresponding catalog administrators can query inactive ones. No team/category/policy DELETE is exposed: deactivate with `isActive=false`. Soft deletion is a model concept, not an operation to invent in the UI. Removing a member with active tickets requires transfer or unassignment first. Current creation does not accept a role in the DTO and assigns only `user`. The prototype's new role selector depends on the endpoints proposed in [api-evolution.md](api-evolution.md); do not send this role to `/auth/sign-up`.

## Access and gaps

Default roles: `user`, `agent`, `manager`, `admin`. Effective authorization combines CASL permissions, branches, and teams; the role name alone is insufficient. Requesters retain access to their own tickets after changing branches. Agents require permission and team/branch membership; managers operate within their branches; administrators have general scope.

| Current gap                                            | Consequence / proposed approach                                                                                                                                                                                                   |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Login/validate return only `id`, `email`, `roles`      | Session data lacks names, effective permissions, branches, and teams. Extend the authenticated contract or add a context endpoint before building reliable menus and selectors. Prototype roles and names are demonstration data. |
| `UsersController` exposes no list/lookup               | There is no `GET /users`. The prototype hides UUIDs and anticipates named selection. Implement the proposed authorized team-candidate and requester lookups before integrating these selectors.                                   |
| Public branches are not the user's authorized branches | Do not allow every catalog branch as if it were authorized; obtain memberships from the future context endpoint.                                                                                                                  |
| No role, permission, or department endpoints           | Keep these areas out of the initial frontend.                                                                                                                                                                                     |
| No global-metric or time-series endpoint               | Obtain current counts with filtered queries using `pageSize=1` and `totalItems`; design a dedicated backend endpoint if aggregation is needed.                                                                                    |
| No notifications/realtime                              | Refresh after actions and offer reload; do not present a functional notification center that does not exist.                                                                                                                      |

Administrative branches have an additional service-level rule. An `admin` menu role does not guarantee that an operation will succeed. Handle 403/409 rather than promising access based only on role.

## Errors

The HTTP filter returns `{ statusCode, error, message, path, timestamp }`; `message` can be a string or an array. Handle 400 for validation, 401 for session failures, 403 for access, 404 for missing resources, 409 for conflicts, 413/415 for uploads, 429 for rate limits, and 5xx for unavailability. Unknown fields are rejected: send only DTO fields, excluding names, avatars, labels, and UI state that are not part of the DTO.
