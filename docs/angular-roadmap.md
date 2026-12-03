# Learn Angular by building Helpdesk

The prototype in `prototype/` is a reference to rebuild with Angular components. You do not need to copy its demonstration JavaScript or implement everything at once. The Angular application already has a login page, a reactive form, authentication HTTP calls, and reusable error alerts; the steps below remain a guide for the rest of the application.

## 1. Visual structure and navigation

Create the layout with navigation and a content area. Turn colors into CSS variables and build button, badge, and empty-state components. Learn templates, bindings, standalone components, and routes. First milestone: navigate between the overview, ticket list, and new-ticket page using typed local data.

## 2. Ticket list

Define types from the contract (`Ticket`, `TicketStatus`, `TicketPriority`, `PagedResponse<T>`). Build the table and filters as components, keeping filters in the URL when useful. Learn inputs and outputs, template control flow, and signal-based state. Start with a local array, then replace its source with an HTTP service. Add the authenticated agent's My work page using the proposed contract in [api-evolution.md](api-evolution.md).

## 3. Ticket creation form

Use Reactive Forms, labels, messages, and validation matching the DTO. Separate the form model from the payload. Filter SLA policies by priority, clear incompatible policies, and omit optional fields when no option is selected. After creation, navigate to the returned ID. Limit descriptions to 5,000 characters and show the maximum and a counter. Milestone: create a local ticket with validation without duplicating state across components.

## 4. Authentication and real data

First confirm the session-context gaps in [api.md](api.md). Configure HttpClient, the API base URL, and cookie credentials. Implement login, validate, logout, a navigation guard, and coordinated renewal. Load tickets and catalogs with loading, error, and empty states. Guards control navigation; authorization remains on the backend.

## 5. Details and actions

Separate the page, conversation, information panel, and action forms. Each action calls its endpoint, waits for success, and replaces the ticket with the response. Initially implement creation → assignment → start → resolution → confirmation; then add hold, cancellation, and reopening. Milestone: no generic selector directly changes `status`.

## 6. Conversation, attachments, and history

Paginate each tab independently. Create comments, distinguish internal notes, upload `FormData`, and download authenticated files. Preserve a saved comment if its attachment upload fails. Display `isOverdue` and pauses as returned by the server.

## 7. Administration

Add teams and members, categories, SLA policies, user creation, and branches according to actual access. Start with categories and teams, limiting descriptions to 1,000 characters. Implement member search and selection without visible UUIDs, and user creation by role once the planned backend endpoints exist. Avoid a full user-management screen until an authorized lookup API exists. Policies use elapsed minutes; deactivation replaces a nonexistent delete operation.

## Suggested application structure

```text
src/app/
  core/                 # session, HTTP client, interceptors, guards, notifications
  layout/               # navigation and application shell
  shared/ui/            # badges, empty states, feedback, pagination
  features/
    auth/               # login and password recovery
    overview/           # current authorized summary
    tickets/            # list, creation, details, and actions
    support-teams/      # teams and members
    ticket-categories/  # categories
    sla-policies/       # policies
    users/              # authorized user creation
    branches/           # branches
```

This is a target structure for incremental implementation; only create feature folders as they become necessary.

## Verify each milestone

- Check desktop, mobile, and keyboard navigation.
- Test action outcomes, including a relevant failure, rather than only implementation details.
- Inspect payloads and cookies in the browser's Network tab when integrating the API.
- For support operations, verify requester and agent accounts: hiding a button does not prove that the server rejects the operation.
- Move on when you can explain the flow between template, component, form, and service.
