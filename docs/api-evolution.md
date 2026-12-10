# Frontend API contract evolution

Requests from December 2, 2026. **Status: planned, not implemented in NestJS.** The local prototype already simulates the screens and interactions below. [api.md](api.md) continues to describe the existing backend contract.

## Work assigned to the signed-in agent

A new `/my-work` screen is available to users authorized to handle tickets and contains only work assigned to the authenticated person. It includes `open`, `in_progress`, and `pending`. A personal work queue is distinct from the `pending` status, which means a ticket is on hold.

Exclude unassigned tickets, tickets assigned to other people, and resolved, closed, or cancelled tickets. A ticket an agent creates for themselves appears here only if it is also assigned to that agent. Agents retain ticket-creation access; requester and agent are independent relationships.

Proposed contract: `GET /tickets/my-pending?page=1&pageSize=20` → paginated tickets. The server obtains the agent from the session and applies permissions, branch/team scope, and all three statuses **before counting and pagination**. Do not accept `assignedToId` from the client or load the entire database for browser-side filtering. Register this static route before `GET /tickets/:ticketId`. Order by creation descending, then ID descending, matching the current list.

## User creation by role

The form requires an access role. The frontend selects the corresponding endpoint; the backend assigns exactly the role fixed by that endpoint and does not accept `role` or `roles` in the body.

| Planned endpoint       | Created role | Allowed operators, subject to effective permissions |
| ---------------------- | ------------ | --------------------------------------------------- |
| `POST /user/requester` | `user`       | Manager or administrator                            |
| `POST /user/agent`     | `agent`      | Manager or administrator                            |
| `POST /user/manager`   | `manager`    | Administrator                                       |
| `POST /user/admin`     | `admin`      | Administrator                                       |

Common body: `{ name, email, password, branches: UUID[] }`, with existing limits. The server must validate authorization for the target role and every branch. Managers may grant only their own branches; administrators follow administrative scope. Create the credential, user, role, and memberships in one transaction. Never accept a higher role through an extra parameter. Duplicate email returns 409.

Currently, `POST /auth/sign-up` creates only `user`; there is no creation by role. Preserve that behavior in the current implementation. When adding the planned endpoints, retain sign-up for `user` compatibility without using it to provision agents or managers. Later role changes are outside this proposal.

## Member selection without visible UUIDs

The team dialog has two columns: **On the team** and **Available users**. The available column supports name/email search and selection of one or more people. Selections persist while the search changes. After addition, a person moves from available users to members. Removal continues to prevent removing people assigned to active tickets.

Dedicated contract: `GET /support-teams/:teamId/available-users?search=&page=1&pageSize=20`. Response:

```json
{
  "items": [
    {
      "id": "00000000-0000-4000-8000-000000000005",
      "name": "Luiza Martins",
      "email": "luiza.martins@example.com",
      "roles": ["agent"]
    }
  ],
  "page": 1,
  "pageSize": 20,
  "totalItems": 1,
  "totalPages": 1
}
```

`search` allows up to 200 characters. Search names and email addresses with case-insensitive partial matching. Because email is encrypted, define an authorized search strategy rather than assuming `ILIKE` can operate on ciphertext. Filter the permitted and eligible set before counting and pagination. Until a suitable index exists, searching the authorized set must retain correct pagination and have documented cost limits.

Eligibility: an existing, nondeleted user with support authorization, not already on the team, and a compatible branch intersection within the operator's administrative scope. “Available” means eligible for membership, not online or idle. The lookup requires permission to edit the team's members and must not expose a public people directory. Return only `id`, `name`, `email`, and `roles`; do not expose credentials, hashes, tokens, or additional personal fields.

Continue adding through `PUT /support-teams/:teamId/members/:userId` and removing through `DELETE` on the same route. Revalidate eligibility when adding, even if the person appeared in search. Multiple additions use one operation per person; show partial results and allow retrying only failed additions. No batch transaction is promised.

Identifiers remain in technical data as keys and HTTP parameters. **Do not show user UUIDs in interface text, options, placeholders, or messages.** Show names and emails to distinguish people with the same name.

For creation on behalf of another person, the additional proposal `GET /users/requesters?branchId=UUID&search=&page=1&pageSize=20` returns the same minimal shape. It requires `ticket_on_behalf`, validates the branch, and filters requesters belonging to it. It is not an unrestricted user directory. The prototype replaces typed UUIDs with named selection after a branch is selected; server search and pagination remain integration work.

## Description limits

| Resource | Planned limit    | Validation scope    |
| -------- | ---------------- | ------------------- |
| Ticket   | 5,000 characters | Creation and update |
| Team     | 1,000 characters | Creation and update |
| Category | 1,000 characters | Creation and update |

Ticket descriptions remain required and cannot contain only whitespace. Team/category descriptions remain optional; updates may use `null` as allowed by the current contract. Implement matching `MaxLength` validators in create/update DTOs and `maxLength` in OpenAPI. Return 400 above the limit without silently truncating.

The frontend uses `maxlength`, shows the maximum below each field, updates a counter, and validates before submission. Backend validation remains authoritative. Limits do not automatically apply to comments, reasons, or resolutions, which are separate fields. Existing over-limit data needs assessment before a future physical database constraint; this proposal changes no data or migrations.

## Visual adjustments

Team create/edit fields use placeholders such as “e.g. Infrastructure” and “e.g. Responsible for branch networks, computers, and printers.” Placeholders supplement visible labels.

Pointer clicks on fields, buttons, and links do not add an extra focus outline. Normal borders remain. Tab navigation keeps a visible focus indicator. Every dialog close button has a 48 × 48 px target, a 32 px symbol, and the accessible name “Close dialog”.

## Branch addresses and Google Maps

The table shows **branch name** and **address**, with the entire row clickable and no UUID or Maps link in the list. Clicking opens **Branch details**, populated with name and address, a map area, and **Save changes**. The fields are editable in that dialog; Cancel or close discards unsaved changes. Creation includes name and one **Full address** field containing street, number, district, city, and state. Do not add student-capacity fields from the reference system; they do not belong to Helpdesk.

Planned contract: `POST /branches/create` accepts `{ name, address }`. `address` is required for new branches, trimmed, nonblank, and at most 500 characters. Validate in the DTO and return 400 without truncation. Current authorization and name-uniqueness rules remain.

Planned editing: `PATCH /branches/:branchId` accepts `{ name?, address? }` with at least one recognized field. A supplied name must be nonblank and at most 200 characters; a supplied address nonblank and at most 500. Trim values, reject `null` and unknown fields, and return 400 for empty or invalid payloads. Preserve omitted fields; updating only a legacy record's name does not invent an address. The dialog submits both populated fields. Return the updated branch, preserving its ID and ticket/user relationships.

Apply the same administrative authorization and administrative-branch membership currently required for creation and listing all branches. Check existence (404) and a duplicate name on another branch (409), without treating the current branch's own name as a duplicate. While authorization depends on `ADMIN_BRANCH` by name, prevent renaming that administrative branch with 409; its address may still change. This endpoint remains a proposal.

`GET /branches`, `GET /branches/all`, and creation responses will include `address`. IDs remain technical relationship keys and are not shown in the table. Legacy branches may return `address: null`, displayed as “Address not provided”. Plan an initially nullable `address varchar(500)` column and backfill legacy data before considering `NOT NULL`; do not invent addresses or silently change existing data. Explicit branch-service projections must also include the field. This document does not implement a migration or change NestJS.

The prototype shows an empty map until an address is entered. After 600 ms without typing, it offers a [Google Maps URLs](https://developers.google.com/maps/documentation/urls/get-started) lookup, which does not require a key: `https://www.google.com/maps/search/?api=1&query=ENCODED_ADDRESS`. The lookup stays inside the create/details dialog, not the table.

For an embedded map, use the `place` mode of the [Maps Embed API](https://developers.google.com/maps/documentation/embed/embedding-map), which requires a key. Set `googleMapsEmbedApiKey` in `docs/prototype/config.js` and serve over HTTP from an authorized origin to enable the real preview. Restrict the browser key to the API and permitted origins. No key is supplied or included. Without a key, the prototype offers external lookup rather than simulating a geographic map.

Escape the address in the UI and URL-encode it. The dialog retains an external link as an alternative to the map. Internet access and provider configuration are required for actual integration; saving address text must not depend on map loading, geocoding, or coordinates. Do not persist iframe HTML, arbitrary URLs, or the Maps key in branch records.

## Sidebar and self-service profile editing

The application uses the available viewport height below the prototype banner. On desktop, main content scrolls independently of the sidebar. The menu scrolls when its options do not fit, keeping account controls in the footer. At very short heights, allow the sidebar itself to scroll so all controls remain accessible. On narrow screens, retain horizontal navigation and the account controls below it without hiding profile or logout.

The footer displays avatar, name, role, and an accessibly labeled sign-out icon. Clicking the profile opens **My profile**, with **User details** (name, email, optional new password, and confirmation) and read-only **Roles** sections. **Save details** belongs in the first section; **Close** is in the dialog footer. Confirmation stays disabled until a new password is entered. A blank password preserves the current one; a new password requires matching confirmation. This screen cannot change roles.

Proposed contract, not yet implemented:

| Operation         | Data                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------- |
| `GET /users/me`   | `{ id, name, email, roles }` for the session user                                                       |
| `PATCH /users/me` | `{ name?, email?, newPassword? }` → `{ profile: { id, name, email, roles }, reauthenticationRequired }` |

These authenticated self-service operations are available to all roles and do not require administrative permission to create/edit other people. Obtain the user from authenticated context; do not accept a target ID, `roles`, branches, or permissions in the payload. Reject unknown fields and empty payloads. This workflow has no role-editing form.

Name: trimmed, nonblank, up to 200 characters. Email: trimmed, normalized to lowercase, valid format, up to 255 characters; check uniqueness among active credentials, excluding the user's own credential. Preserve the current backend's email encryption and search hash. Duplicates return 409 without partially changing the name or password. New password: 5–100 characters, without trimming; omit when blank. `confirmPassword` is frontend validation, not an API field. Never return or log passwords or hashes.

Saving a name change keeps the session and updates the sidebar and returned profile. The dialog remains open with success feedback. Changing email or password requires signing in again, explained in the form: return `reauthenticationRequired=true`, clear cookies, and revoke the credential's sessions. Plan recent-authentication verification for these operations; its timestamp must come from the original login, not be renewed by refresh.

The current guard validates the JWT and loads the user, but does not compare credential/session versions. Before promising immediate revocation of issued access tokens, implement a mechanism such as `authVersion` on the credential and token, checked by the guard. Revoking only refresh tokens does not automatically invalidate a still-valid access token. These authentication and persistence changes are future requirements; this proposal changes no guard or entity.

The prototype updates fictional name/email values only in memory, updates avatar initials, and simulates returning to login when credentials change. No password is stored or sent. Closing without saving discards entered values; reloading restores the original demo data. The dialog does not implement actual recent-authentication verification.

## Future implementation acceptance criteria

- Verify My work without leaking tickets across agents, branches, or teams; validate totals and pagination with server-side filters.
- Test every user-creation endpoint by role, rejecting unauthorized target roles and role fields in payloads.
- Test search and selection with duplicate names, no results, multiple pages, existing members, and partial addition failures.
- Test descriptions at and above the limits in creation and updates; preserve input after a 400 response.
- Verify that an agent can create a ticket for themselves without automatically becoming its assigned agent.
- Test branch-dialog opening, name/address editing, cancellation without saving, unchanged names without false conflicts, duplicate names, relationship preservation, required addresses and the 500-character limit, and Maps unavailability.
- Test profiles for every role, rejection of role/target-ID changes, blank passwords, mismatched confirmation, unchanged/duplicate emails, atomic updates, and effective session invalidation after credential changes.
- Check the sidebar on short and narrow screens, menu overflow, long main content, footer access, and keyboard navigation.

The backend proposal lives in `docs/frontend-evolution.md`, with its planned contract in `docs/openapi-proposed.yaml`. Keep the current OpenAPI separate so proposed behavior is not presented as already implemented.

## Users management prototype update

The navigation destination is now `/users` (Users), replacing `/users/new`. Both standalone prototypes show a fictional users table, a New user dialog, and row editing for name, email, and branch associations. Managers manage requester and agent examples; administrators manage all role examples. Existing roles are read-only in the edit dialog. Creation and edits are in memory only, and passwords are never stored.

This interaction is a UI proposal, not a new backend contract. Listing users and administratively editing another user's details or branches require separate authorized API contracts and implementation; `/users/me` is still self-service only. The Angular page remains a title placeholder with the existing manager/administrator route access.
