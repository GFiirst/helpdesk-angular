/* Standalone prototype. Simplified presentation objects and permissions. */
'use strict';

const $ = (selector, root = document) => root.querySelector(selector);
const esc = (value = '') =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const uid = (n) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
const statuses = {
  open: 'Open',
  in_progress: 'In progress',
  pending: 'On hold',
  resolved: 'Resolved',
  closed: 'Closed',
  cancelled: 'Cancelled',
};
const priorities = { low: 'Low', medium: 'Medium', high: 'High', critical: 'Critical' };
const reasons = {
  awaiting_requester: 'Awaiting requester',
  awaiting_supplier: 'Awaiting supplier',
  scheduled_work: 'Scheduled work',
  awaiting_closure: 'Awaiting confirmation',
};
const roles = {
  user: 'Requester',
  agent: 'Agent',
  manager: 'Manager',
  admin: 'Administrator',
};
const descriptionLimits = { ticket: 5000, catalog: 1000 };
const people = [
  {
    id: uid(1),
    name: 'Ana Souza',
    email: 'ana.souza@example.com',
    initials: 'AS',
    role: 'user',
    branchIds: [uid(11), uid(12)],
  },
  {
    id: uid(2),
    name: 'Bruno Lima',
    email: 'bruno.lima@example.com',
    initials: 'BL',
    role: 'agent',
    branchIds: [uid(11), uid(12)],
  },
  {
    id: uid(3),
    name: 'Maria Costa',
    email: 'maria.costa@example.com',
    initials: 'MC',
    role: 'agent',
    branchIds: [uid(11), uid(12)],
  },
  {
    id: uid(4),
    name: 'Carlos Alves',
    email: 'carlos.alves@example.com',
    initials: 'CA',
    role: 'user',
    branchIds: [uid(11), uid(12)],
  },
  {
    id: uid(5),
    name: 'Luiza Martins',
    email: 'luiza.martins@example.com',
    initials: 'LM',
    role: 'agent',
    branchIds: [uid(11)],
  },
  {
    id: uid(6),
    name: 'Pedro Santos',
    email: 'pedro.santos@example.com',
    initials: 'PS',
    role: 'agent',
    branchIds: [uid(11), uid(12)],
  },
];
const branches = [
  { id: uid(11), name: 'Downtown', address: '123 Flower Street, Downtown, Cuiaba, MT, Brazil' },
  {
    id: uid(12),
    name: 'North Office',
    address: '450 Palm Avenue, North District, Cuiaba, MT, Brazil',
  },
];
const teams = [
  {
    id: uid(21),
    name: 'Infrastructure',
    description: 'Connectivity, equipment, and workplace systems.',
    isActive: true,
    members: [uid(2), uid(3)],
  },
  {
    id: uid(22),
    name: 'Systems',
    description: 'Applications, access, and internal systems.',
    isActive: true,
    members: [uid(2)],
  },
  {
    id: uid(23),
    name: 'Telephony',
    description: 'Previous team, retained for reference.',
    isActive: false,
    members: [],
  },
];
const categories = [
  {
    id: uid(31),
    name: 'Networking and connectivity',
    description: 'Internet, internal network, and VPN.',
    defaultTeamId: uid(21),
    parentId: null,
    isActive: true,
  },
  {
    id: uid(32),
    name: 'System access',
    description: 'Permissions and application access.',
    defaultTeamId: uid(22),
    parentId: null,
    isActive: true,
  },
  {
    id: uid(33),
    name: 'Equipment',
    description: 'Computers, monitors, and printers.',
    defaultTeamId: uid(21),
    parentId: null,
    isActive: true,
  },
];
const policies = [
  {
    id: uid(41),
    name: 'Critical · 2 hours',
    priority: 'critical',
    resolutionMinutes: 120,
    isActive: true,
  },
  { id: uid(42), name: 'High · 8 hours', priority: 'high', resolutionMinutes: 480, isActive: true },
  {
    id: uid(43),
    name: 'Standard · 24 hours',
    priority: 'medium',
    resolutionMinutes: 1440,
    isActive: true,
  },
  {
    id: uid(44),
    name: 'Low · 48 hours',
    priority: 'low',
    resolutionMinutes: 2880,
    isActive: true,
  },
];
const tickets = [
  [
    1048,
    'Cannot access the finance network',
    'Since this morning I cannot access shared folders or the finance system. Other computers in the department are connected normally.',
    'in_progress',
    'high',
    1,
    11,
    21,
    2,
    31,
    42,
    false,
  ],
  [
    1047,
    'ERP access request',
    'I need access to the purchasing module to track department orders.',
    'open',
    'medium',
    4,
    11,
    22,
    null,
    32,
    43,
    false,
  ],
  [
    1046,
    'Printer not recognized',
    'The department printer no longer appears in the list of available devices.',
    'pending',
    'medium',
    1,
    12,
    21,
    3,
    33,
    43,
    false,
  ],
  [
    1045,
    'VPN disconnects during use',
    'The VPN connection drops during remote access.',
    'in_progress',
    'critical',
    4,
    11,
    21,
    2,
    31,
    41,
    true,
  ],
  [
    1044,
    'Sales application update',
    'The application needs an update before the next customer visit.',
    'resolved',
    'low',
    1,
    11,
    22,
    2,
    32,
    44,
    false,
  ],
  [
    1043,
    'Monitor has no display',
    'The monitor does not display an image when the computer starts.',
    'open',
    'high',
    1,
    11,
    21,
    null,
    33,
    null,
    false,
  ],
  [
    1042,
    'Access to the contracts folder',
    'Request for access to the shared team folder.',
    'closed',
    'medium',
    4,
    12,
    22,
    2,
    32,
    43,
    false,
  ],
  [
    1041,
    'Keyboard replacement',
    'Request superseded by a purchase already approved by the department.',
    'cancelled',
    'low',
    1,
    11,
    21,
    null,
    33,
    null,
    false,
  ],
].map(
  (
    [
      number,
      title,
      description,
      status,
      priority,
      requester,
      branch,
      team,
      assigned,
      category,
      policy,
      isOverdue,
    ],
    index,
  ) => ({
    id: uid(number),
    number,
    title,
    description,
    status,
    priority,
    requesterId: uid(requester),
    branchId: uid(branch),
    teamId: uid(team),
    assignedToId: assigned ? uid(assigned) : null,
    categoryId: uid(category),
    slaPolicyId: policy ? uid(policy) : null,
    isOverdue,
    createdAt: new Date(Date.parse('2026-12-02T13:15:00Z') - index * 3600000).toISOString(),
    pendingReason: status === 'pending' ? 'awaiting_requester' : null,
    resolution:
      status === 'resolved'
        ? 'The application has been updated and checked with the department. Could you test it again?'
        : null,
    comments: [
      { authorId: uid(requester), content: description, isInternal: false, date: 'Dec 2 · 08:15' },
      ...(assigned
        ? [
            {
              authorId: uid(assigned),
              content:
                status === 'pending'
                  ? 'Could you provide the printer model and a screenshot of the error message?'
                  : 'I have received your request. I will investigate and update you here.',
              isInternal: false,
              date: 'Dec 2 · 08:32',
            },
          ]
        : []),
      ...(status === 'in_progress'
        ? [
            {
              authorId: uid(2),
              content: 'Check the configuration before escalating to another support level.',
              isInternal: true,
              date: 'Dec 2 · 08:45',
            },
          ]
        : []),
      ...(status === 'resolved'
        ? [
            {
              authorId: uid(2),
              content:
                'The application has been updated and checked with the department. Could you test it again?',
              isInternal: false,
              date: 'Dec 2 · 09:00',
            },
          ]
        : []),
    ],
    history: [
      {
        title: 'Ticket opened',
        description: 'Request received and added to the queue.',
        isInternal: false,
        date: 'Dec 2 · 08:15',
      },
    ],
    pauses:
      status === 'pending'
        ? [{ reason: 'awaiting_requester', startedAt: 'Dec 2 · 09:10', endedAt: null }]
        : status === 'resolved'
          ? [{ reason: 'awaiting_closure', startedAt: 'Dec 2 · 09:00', endedAt: null }]
          : [],
    attachments:
      number === 1048 ? [{ name: 'error-screenshot.png', size: '184 KB', isInternal: false }] : [],
  }),
);

let role = 'agent';
let detailTab = 'conversation';
let listPage = 1;
const pageSize = 5;
let filters = {
  search: '',
  status: '',
  priority: '',
  branch: '',
  unassigned: false,
  overdue: false,
};
let toastTimer;
let mapPreviewTimer;
let catalogSequence = 200;
let modalReturnFocus;
const support = () => role !== 'user';
const manager = () => ['manager', 'admin'].includes(role);
const currentId = () => (role === 'user' ? uid(1) : uid(2));
const person = (id) => people.find((p) => p.id === id);
const nameOf = (collection, id, fallback = 'Not specified') =>
  collection.find((item) => item.id === id)?.name ?? fallback;
const terminal = (t) => ['closed', 'cancelled'].includes(t.status);
const visibleTickets = () => tickets.filter((t) => support() || t.requesterId === currentId());
const pendingTickets = () =>
  visibleTickets().filter(
    (t) => t.assignedToId === currentId() && ['open', 'in_progress', 'pending'].includes(t.status),
  );
const allowedCreationRoles = () =>
  role === 'admin' ? roles : { user: roles.user, agent: roles.agent };
const dateLabel = (date) =>
  new Intl.DateTimeFormat('en-US', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'America/Cuiaba',
  }).format(new Date(date));
const avatar = (id) =>
  `<span class="avatar" aria-hidden="true">${esc(person(id)?.initials ?? 'US')}</span>`;
const badge = (t) => `<span class="badge ${t.status}">${statuses[t.status]}</span>`;
const options = (items, selected = '', empty = 'Select') =>
  `<option value="">${esc(empty)}</option>${items.map((item) => `<option value="${esc(item.id)}" ${item.id === selected ? 'selected' : ''}>${esc(item.name)}</option>`).join('')}`;
const enumOptions = (items, selected = '', empty = 'All') =>
  options(
    Object.entries(items).map(([id, name]) => ({ id, name })),
    selected,
    empty,
  );
const button = (action, text, classes = '', attrs = '') =>
  `<button class="btn ${classes}" type="button" data-action="${action}" ${attrs}>${text}</button>`;
const descriptionField = (kind, value = '', required = false, full = false, placeholder = '') => {
  const limit = descriptionLimits[kind];
  return `<label${full ? ' class="field-full"' : ''}>Description${required ? ' *' : ''}<textarea name="description" ${required ? 'required' : ''} rows="5" maxlength="${limit}" aria-describedby="description-hint" placeholder="${esc(placeholder)}">${esc(value)}</textarea><span class="field-hint" id="description-hint">Maximum ${limit.toLocaleString('en-US')} characters · <span data-description-count>${value.length}</span>/${limit.toLocaleString('en-US')}</span></label>`;
};
const icon = (path) =>
  `<svg class="nav-symbol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">${path}</svg>`;
const icons = {
  overview: icon(
    '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  ),
  tickets: icon(
    '<path d="M4 5h16v5a2 2 0 0 0 0 4v5H4v-5a2 2 0 0 0 0-4z"/><path d="M9 9h6m-6 6h4"/>',
  ),
  pending: icon('<path d="M8 4H5v17h14V4h-3M9 3h6v4H9zM8 12l2 2 5-5m-7 9h7"/>'),
  teams: icon(
    '<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m0-16a3 3 0 0 1 0 6m3 3a5 5 0 0 1 3 5v2"/>',
  ),
  categories: icon('<path d="M3 4h7l11 11-7 7L3 11z"/><circle cx="7" cy="8" r="1"/>'),
  sla: icon('<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>'),
  users: icon('<circle cx="10" cy="8" r="4"/><path d="M3 22v-3a7 7 0 0 1 11-6m4 1v8m-4-4h8"/>'),
  branches: icon(
    '<path d="M5 22V3h14v19M3 22h18M9 7h2m2 0h2M9 11h2m2 0h2m-6 4h2m2 0h2M10 22v-4h4v4"/>',
  ),
};
const brand = () =>
  '<a class="brand" href="#/overview"><span><strong>Helpdesk</strong><small>Support center</small></span></a>';
const navigation = [
  ['overview', 'Overview'],
  ['tickets', 'Tickets'],
  ['pending', 'My work'],
  ['teams', 'Teams'],
  ['categories', 'Categories'],
  ['sla', 'SLA policies'],
  ['users', 'Users'],
  ['branches', 'Branches'],
];
const navAllowed = (key) =>
  ['overview', 'tickets'].includes(key) ||
  (key === 'pending' ? support() : key === 'branches' ? role === 'admin' : manager());

function notify(message) {
  clearTimeout(toastTimer);
  $('#toast').textContent = message;
  toastTimer = setTimeout(() => {
    $('#toast').textContent = '';
  }, 4500);
}

function heading(kicker, title, subtitle, action = '') {
  return `<div class="page-heading"><div><p class="eyebrow">${kicker}</p><h1>${title}</h1><p>${subtitle}</p></div>${action}</div>`;
}

function shell(content, section) {
  const user = person(currentId());
  return `<div class="shell"><aside class="sidebar">${brand()}<div class="sidebar-demo"><label><span>Demo role</span><select id="role" class="profile-select">${Object.entries(
    roles,
  )
    .map(
      ([key, label]) =>
        `<option value="${key}" ${key === role ? 'selected' : ''}>${label}</option>`,
    )
    .join('')}</select></label></div><nav aria-label="Main navigation">${navigation
    .filter(([key]) => navAllowed(key))
    .map(
      ([key, name]) =>
        `${key === 'teams' ? '<div class="nav-label">Administration</div>' : ''}<a class="nav-link ${key === section ? 'active' : ''}" href="#/${key}" ${key === section ? 'aria-current="page"' : ''}>${icons[key]}${name}</a>`,
    )
    .join(
      '',
    )}</nav><div class="sidebar-account"><button type="button" class="sidebar-profile" data-action="edit-profile" aria-label="Edit my profile: ${esc(user.name)}">${avatar(user.id)}<span class="sidebar-profile-details"><strong>${esc(user.name)}</strong><small>${roles[role]}</small></span></button><a class="sidebar-logout" href="#/login" aria-label="Sign out" title="Sign out">${icon('<path d="M9 4H4v16h5m5-13 5 5-5 5m-6-5h11"/>')}</a></div></aside><div class="workspace"><main id="content" tabindex="-1">${content}</main></div></div>`;
}

function slaLabel(t) {
  if (!t.slaPolicyId) return '<span class="muted small">No SLA</span>';
  if (t.status === 'cancelled') return '<span class="muted small">Not evaluated</span>';
  if (t.status === 'pending' && t.pendingReason === 'awaiting_requester')
    return `<span class="small">Paused${t.isOverdue ? ' · already overdue' : ''}</span>`;
  return t.isOverdue
    ? '<span class="late">Overdue</span>'
    : `<span class="on-time">${['resolved', 'closed'].includes(t.status) ? 'Resolved on time' : 'On time'}</span>`;
}

function ticketTable(items, paginated = false) {
  const page = paginated ? items.slice((listPage - 1) * pageSize, listPage * pageSize) : items;
  const rows = page
    .map(
      (t) =>
        `<tr class="ticket-row" data-ticket-id="${t.id}"><td><span class="ticket-no">#${t.number}</span></td><td><a class="ticket-link" href="#/tickets/${t.id}">${esc(t.title)}</a><span class="ticket-meta">${esc(nameOf(categories, t.categoryId))} · ${esc(nameOf(branches, t.branchId))}</span></td><td>${badge(t)}</td><td><span class="priority ${t.priority}">${priorities[t.priority]}</span></td><td><span>${esc(person(t.assignedToId)?.name ?? 'Unassigned')}</span><span class="ticket-meta">${esc(nameOf(teams, t.teamId))}</span></td><td>${slaLabel(t)}</td></tr>`,
    )
    .join('');
  return `${items.length ? `<div class="table-wrap"><table><caption class="sr-only">Tickets visible to the selected role</caption><thead><tr><th scope="col">Number</th><th scope="col">Ticket</th><th scope="col">Status</th><th scope="col">Priority</th><th scope="col">Assigned agent</th><th scope="col">SLA</th></tr></thead><tbody>${rows}</tbody></table></div>` : '<div class="empty"><strong>No tickets found</strong>Adjust the filters to find another request.<br><button class="btn" data-action="clear-filters">Clear filters</button></div>'}<div class="panel-foot"><span>${paginated ? `${items.length ? (listPage - 1) * pageSize + 1 : 0}–${Math.min(listPage * pageSize, items.length)} of ${items.length}` : `${items.length} tickets`} · demo data</span>${paginated ? `<div class="actions">${button('prev-page', 'Previous', 'compact', listPage <= 1 ? 'disabled' : '')}<span>Page ${listPage} of ${Math.max(1, Math.ceil(items.length / pageSize))}</span>${button('next-page', 'Next', 'compact', listPage * pageSize >= items.length ? 'disabled' : '')}</div>` : '<a href="#/tickets">View all tickets</a>'}</div>`;
}

function overview() {
  const items = visibleTickets();
  const stats = [
    ['In the queue', items.filter((t) => t.status === 'open').length, 'Waiting to start'],
    ['In progress', items.filter((t) => t.status === 'in_progress').length, 'Work in progress'],
    ['On hold', items.filter((t) => t.status === 'pending').length, 'Hold reason recorded'],
    ['Overdue', items.filter((t) => t.isOverdue).length, 'Need attention'],
  ];
  return (
    heading(
      'YOUR WORKSPACE',
      `Hello, ${esc(person(currentId()).name.split(' ')[0])}.`,
      'Track requests and pick up where you left off.',
      '<a class="btn primary" href="#/new">+ New ticket</a>',
    ) +
    `<p class="small muted">Summary of the fictional data visible to this role · reference: Dec 2, 2026</p><section class="stats" aria-label="Ticket summary">${stats.map(([label, count, hint], i) => `<article class="stat ${i === 3 ? 'attention' : ''}"><span class="stat-label">${label}</span><strong class="stat-value">${String(count).padStart(2, '0')}</strong><small>${hint}</small></article>`).join('')}</section><section class="panel"><div class="panel-head"><div><h2>Recent tickets</h2><p>The context of every request, all in one place.</p></div><span class="badge open">${roles[role]}</span></div>${ticketTable(items.slice(0, 5))}</section>`
  );
}

function filteredTickets() {
  return visibleTickets().filter(
    (t) =>
      (!filters.search ||
        `${t.number} ${t.title} ${t.description}`
          .toLocaleLowerCase('en-US')
          .includes(filters.search.toLocaleLowerCase('en-US'))) &&
      (!filters.status || t.status === filters.status) &&
      (!filters.priority || t.priority === filters.priority) &&
      (!filters.branch || t.branchId === filters.branch) &&
      (!filters.unassigned || !t.assignedToId) &&
      (!filters.overdue || t.isOverdue),
  );
}

function list() {
  return (
    heading(
      'SUPPORT CENTER',
      support() ? 'All tickets' : 'My tickets',
      'Find a request and track its progress.',
      '<a class="btn primary" href="#/new">+ New ticket</a>',
    ) +
    `<section class="panel"><form id="filters"><div class="filter-bar"><label>Search tickets<input name="search" placeholder="Title, description, or number" value="${esc(filters.search)}" type="search" maxlength="200"></label><label>Status<select name="status">${enumOptions(statuses, filters.status, 'All statuses')}</select></label><label>Priority<select name="priority">${enumOptions(priorities, filters.priority, 'All')}</select></label><label>Branch<select name="branch">${options(branches, filters.branch, 'All branches')}</select></label></div><div class="filter-options"><label class="check"><input type="checkbox" name="unassigned" ${filters.unassigned ? 'checked' : ''}>Unassigned</label><label class="check"><input type="checkbox" name="overdue" ${filters.overdue ? 'checked' : ''}>Overdue only</label><button class="btn compact primary" type="submit">Apply filters</button>${button('clear-filters', 'Clear', 'text compact')}</div></form><div id="ticket-results">${ticketTable(filteredTickets(), true)}</div></section>`
  );
}

function pendingPage() {
  const items = pendingTickets();
  return (
    heading('MY WORK', 'My work', 'Only tickets assigned to you that still need attention.') +
    `<section class="panel"><div class="panel-head"><div><h2>My work list</h2><p>${esc(person(currentId()).name)} · open, in progress, and on hold</p></div><span class="badge open">${items.length} assigned ticket(s)</span></div>${items.length ? ticketTable(items) : '<div class="empty"><strong>No assigned work here</strong>You have no active tickets assigned at the moment.</div>'}</section>`
  );
}

function newTicket() {
  const related = new URLSearchParams(location.hash.split('?')[1] ?? '').get('related') ?? '';
  return (
    heading(
      'A NEW REQUEST',
      'How can we help?',
      'Tell us what happened. Your request will be sent to the support team.',
    ) +
    `<div class="grid-two"><form id="new-ticket" class="panel"><div class="panel-body"><section class="form-section"><h2>About the request</h2><div class="fields"><label class="field-full">Title *<input name="title" required maxlength="200" placeholder="e.g. I cannot access the finance system"><span class="field-hint">A concise summary of up to 200 characters.</span></label>${descriptionField('ticket', '', true, true, 'Explain the issue, when it started, and what you have already tried.')}<label>Branch *<select name="branchId" required>${options(branches, '', 'Select your branch')}</select></label><label>Category<select name="categoryId" id="new-category">${options(
      categories.filter((c) => c.isActive),
      '',
      'No category',
    )}</select></label></div></section><section class="form-section"><h2>Routing and deadline</h2><div class="fields"><label>Team<select name="teamId" id="new-team">${options(
      teams.filter((t) => t.isActive),
      '',
      'Use the category suggestion',
    )}</select></label><label>Priority<select name="priority" id="new-priority">${enumOptions(priorities, 'medium', 'Select')}</select></label><label class="field-full">SLA policy<select name="slaPolicyId" id="new-policy">${options(
      policies.filter((p) => p.isActive && p.priority === 'medium'),
      '',
      'No SLA',
    )}</select><span class="field-hint">Optional. Only policies compatible with the selected priority.</span></label><label class="field-full">Related ticket<select name="relatedTicketId">${options(
      visibleTickets().map((t) => ({ id: t.id, name: `#${t.number} · ${t.title}` })),
      related,
      'None',
    )}</select></label>${manager() ? `<label class="field-full">Create for someone else<select name="requesterId" id="new-requester">${options([], '', 'For myself')}</select><span class="field-hint">Select a branch first. Authorized people will be identified by name and email.</span></label>` : ''}</div></section><div class="form-footer"><a class="btn" href="#/tickets">Cancel</a><button class="btn primary" type="submit">Create ticket</button></div></div></form><aside><section class="panel side-note"><p class="eyebrow">A GOOD START</p><h2>Help the team understand.</h2><ol><li>Describe the expected behavior and what happened.</li><li>Explain who was affected and when it started.</li><li>After creating the ticket, you can send messages and attach files.</li></ol></section><div class="info">The ticket starts as <strong>Open</strong>. Assigning an agent and starting work are the next steps.</div></aside></div>`
  );
}

function detail(t) {
  const own = t.requesterId === currentId();
  const active = !terminal(t);
  let actions = '';
  if (support() && active) {
    actions += button('assignment', 'Assign / transfer', '', `data-id="${t.id}"`);
    if (t.status === 'open')
      actions += button('start', 'Start work', 'primary', `data-id="${t.id}"`);
    if (t.status === 'pending')
      actions += button('resume', 'Resume work', 'primary', `data-id="${t.id}"`);
    if (['in_progress', 'pending'].includes(t.status))
      actions +=
        button(
          'wait',
          t.status === 'pending' ? 'Change hold reason' : 'Place on hold',
          '',
          `data-id="${t.id}"`,
        ) + button('resolve', 'Record resolution', 'primary', `data-id="${t.id}"`);
    actions += button('priority', 'Change priority', '', `data-id="${t.id}"`);
  }
  if (active && (support() || (own && t.status === 'open')))
    actions += button('edit-ticket', 'Edit details', '', `data-id="${t.id}"`);
  if (t.status === 'resolved') {
    if (own) actions += button('close', 'Confirm resolution', 'primary', `data-id="${t.id}"`);
    if (own || support()) actions += button('reopen', 'Reopen ticket', '', `data-id="${t.id}"`);
  }
  if (['open', 'in_progress', 'pending'].includes(t.status) && (own || support()))
    actions += button('cancel', 'Cancel ticket', 'danger text', `data-id="${t.id}"`);
  if (!active)
    actions = `<a class="btn primary" href="#/new?related=${t.id}">Create related ticket</a>`;
  const tabs = {
    conversation: 'Conversation',
    attachments: 'Attachments',
    history: 'History',
    pauses: 'SLA pauses',
  };
  return `<a class="back-link" href="#/tickets">All tickets</a><div class="detail-heading"><div class="actions"><span class="ticket-no">TICKET #${t.number}</span>${badge(t)}</div><h1>${esc(t.title)}</h1><p class="muted small">Opened by ${esc(person(t.requesterId)?.name ?? 'User')} · ${dateLabel(t.createdAt)}</p></div>${t.status === 'resolved' ? `<div class="info" style="margin-bottom:22px"><strong>Resolution recorded.</strong> ${own ? 'Test the resolution and confirm closure, or reopen with an explanation of the remaining issue.' : 'Manual confirmation must be completed by the requester.'}</div>` : ''}<div class="grid-two"><div><section class="panel"><div class="panel-head"><h2>Request description</h2></div><div class="panel-body"><p class="description">${esc(t.description)}</p></div></section><section class="panel"><div class="tabs" role="tablist" aria-label="Ticket information">${Object.entries(
    tabs,
  )
    .map(
      ([key, name]) =>
        `<button class="tab" id="tab-${key}" role="tab" aria-selected="${key === detailTab}" aria-controls="detail-tab" tabindex="${key === detailTab ? '0' : '-1'}" data-tab="${key}" type="button">${name}</button>`,
    )
    .join(
      '',
    )}</div><div class="panel-body" id="detail-tab" role="tabpanel" aria-labelledby="tab-${detailTab}" tabindex="0">${tabContent(t)}</div></section></div><aside><section class="panel"><div class="panel-head"><h2>Ticket details</h2></div><div class="panel-body"><dl class="detail-list">${[
    ['Priority', priorities[t.priority]],
    ['Branch', nameOf(branches, t.branchId)],
    ['Category', nameOf(categories, t.categoryId)],
    ['Team', nameOf(teams, t.teamId)],
    ['Assigned agent', person(t.assignedToId)?.name ?? 'Unassigned'],
  ]
    .map(([label, value]) => `<div><dt>${label}</dt><dd>${esc(value)}</dd></div>`)
    .join(
      '',
    )}</dl><div class="sla-box"><strong>${slaLabel(t)}</strong><p>${t.slaPolicyId ? `${esc(nameOf(policies, t.slaPolicyId))}<br>${t.pendingReason ? esc(reasons[t.pendingReason]) : t.status === 'resolved' ? 'Awaiting requester confirmation' : 'Resolution deadline in elapsed hours'}<br>Illustrative indicators; actual calculations are provided by the API.` : 'This ticket was created without an SLA deadline.'}</p></div><div class="side-actions">${actions}</div>${!own && t.status === 'resolved' ? '<p class="small muted" style="margin-top:18px">Select the Requester role to try confirming tickets belonging to Ana Souza.</p>' : ''}</div></section></aside></div>`;
}

function tabContent(t) {
  if (detailTab === 'conversation')
    return `${t.comments
      .filter((c) => !c.isInternal || support())
      .map(
        (c) =>
          `<article class="message ${c.isInternal ? 'internal' : ''}">${avatar(c.authorId)}<div class="bubble"><strong>${esc(person(c.authorId)?.name ?? 'User')}</strong><small>${esc(c.date)}${c.isInternal ? ' · Internal note · support only' : ' · Public message'}</small><p>${esc(c.content)}</p></div></article>`,
      )
      .join(
        '',
      )}${terminal(t) ? '<div class="info">Ticket finalized. The conversation remains available for reference.</div>' : `<form id="comment-form" class="comment-form" data-id="${t.id}"><label>Your message<textarea name="content" required placeholder="Write an update for this ticket."></textarea></label><div class="comment-bottom">${support() ? '<label class="check"><input name="isInternal" type="checkbox">Internal note · support only</label>' : '<span class="small muted">Message visible to support</span>'}<button class="btn primary" type="submit">Send message</button></div></form>`}`;
  if (detailTab === 'attachments')
    return `<p class="small muted">Illustrative files. The prototype does not read or transfer files.</p>${t.attachments.length ? t.attachments.map((a) => `<div class="panel-head"><div><strong class="text-wrap">${esc(a.name)}</strong><p>${esc(a.size)} · public</p></div>${button('demo-download', 'Download', 'compact')}</div>`).join('') : '<div class="empty"><strong>No attachments</strong>Screenshots and documents can be uploaded after integration.</div>'}${!terminal(t) ? button('demo-upload', 'Attach a sample file', '', `data-id="${t.id}"`) : ''}`;
  if (detailTab === 'history')
    return t.history
      .filter((e) => support() || !e.isInternal)
      .slice()
      .reverse()
      .map(
        (e) =>
          `<article class="event"><strong>${esc(e.title)}</strong><p>${esc(e.description)}</p><span class="small muted">${esc(e.date)}${e.isInternal ? ' · Support only' : ''}</span></article>`,
      )
      .join('');
  return `<div class="info" style="margin-bottom:22px">Read-only intervals. Pauses are controlled by the support workflow.</div>${t.pauses.length ? t.pauses.map((p) => `<article class="event"><strong>${esc(reasons[p.reason])}</strong><p>Start: ${esc(p.startedAt)}<br>End: ${esc(p.endedAt ?? 'Ongoing')}</p></article>`).join('') : '<div class="empty"><strong>No pauses recorded</strong>Waiting for suppliers and scheduled work do not pause the SLA.</div>'}`;
}

function catalog(kind) {
  const config = {
    teams: [
      'SUPPORT TEAMS',
      'People solving problems together.',
      'Organize queues and assigned agents.',
      teams,
      'New team',
    ],
    categories: [
      'CATEGORIES',
      'A place for every topic.',
      'Classify requests and suggest the destination team.',
      categories,
      'New category',
    ],
    sla: [
      'SLA POLICIES',
      'Clear resolution deadlines.',
      'Set resolution times for new tickets by priority.',
      policies,
      'New policy',
    ],
  }[kind];
  const [kicker, title, subtitle, data, newLabel] = config;
  return (
    heading(
      kicker,
      title,
      subtitle,
      button('catalog-new', `+ ${newLabel}`, 'primary', `data-kind="${kind}"`),
    ) +
    (kind === 'sla'
      ? '<div class="info" style="margin-bottom:24px">Deadlines use <strong>elapsed minutes</strong>. Changes apply to new assignments of a policy; existing tickets retain their copied deadline.</div>'
      : '') +
    `<div class="catalog-grid">${data.map((item) => `<article class="panel catalog-card"><span class="badge ${item.isActive ? 'active' : 'inactive'}">${item.isActive ? 'Active' : 'Inactive'}</span><h2>${esc(item.name)}</h2><p>${kind === 'sla' ? `${priorities[item.priority]} · ${item.resolutionMinutes} minutes (${Number((item.resolutionMinutes / 60).toFixed(2))} h)` : esc(item.description || 'No description')}</p>${kind === 'categories' ? `<p>Default team: <strong>${esc(nameOf(teams, item.defaultTeamId, 'None'))}</strong><br>Parent category: ${esc(nameOf(categories, item.parentId, 'None'))}</p>` : ''}${kind === 'teams' ? `<p>${item.members.length} team member(s)</p>` : ''}<div class="actions">${button('catalog-edit', 'Edit', 'compact', `data-kind="${kind}" data-id="${item.id}"`)}${kind === 'teams' ? button('members', 'View members', 'compact text', `data-id="${item.id}"`) : ''}</div></article>`).join('')}</div>`
  );
}

function usersPage() {
  const visibleUsers = people.filter((user) => Object.hasOwn(allowedCreationRoles(), user.role));
  return heading("PEOPLE AND ACCESS", "Users", "Select a user to edit their details and accessible branches.", button('user-new', "+ New user", 'primary')) +
    `<section class="panel"><div class="table-wrap"><table><thead><tr><th scope="col">Full name</th><th scope="col">Email</th><th scope="col">Access role</th><th scope="col">Branches</th></tr></thead><tbody>${visibleUsers.map((user) => `<tr class="user-row" data-action="user-edit" data-id="${user.id}"><td><button type="button" class="user-name" data-action="user-edit" data-id="${user.id}">${esc(user.name)}</button></td><td>${esc(user.email)}</td><td>${esc(roles[user.role])}</td><td>${esc(user.branchIds.map((id) => branches.find((branch) => branch.id === id)?.name).filter(Boolean).join(', ') || "No branch assigned")}</td></tr>`).join('') || '<tr><td colspan="4" class="empty">No users available.</td></tr>'}</tbody></table></div></section><p class="small muted">Fictional users. Changes are kept only in memory until you reload.</p>`;
}

function userModal(id) {
  if (!manager()) return;
  const existing = id ? people.find((user) => user.id === id) : null;
  if (id && (!existing || !Object.hasOwn(allowedCreationRoles(), existing.role))) return notify("You cannot edit this user.");
  openModal(
    existing ? "Edit user" : "Create user",
    `<div class="fields"><label class="field-full">Full name *<input name="name" required maxlength="200" autocomplete="off" value="${esc(existing?.name ?? '')}"></label><label class="field-full">Email *<input name="email" type="email" required maxlength="255" autocomplete="off" value="${esc(existing?.email ?? '')}"></label>${existing ? `<div class="field-full"><strong>Access role</strong><p>${esc(roles[existing.role])}</p><p class="field-hint">Roles are assigned when the account is created.</p></div>` : `<label class="field-full">Access role *<select name="role" required>${enumOptions(allowedCreationRoles(), 'user')}</select></label><label class="field-full">Initial password *<input name="password" type="password" required minlength="6" maxlength="100" autocomplete="new-password"></label>`}<fieldset class="field-full"><legend>Accessible branches *</legend>${branches.map((branch) => `<label class="check" style="margin:12px 0"><input name="branches" type="checkbox" value="${branch.id}" ${existing?.branchIds.includes(branch.id) ? 'checked' : ''}>${esc(branch.name)}</label>`).join('')}</fieldset></div><p class="field-hint">Use fictional data. No real account or password is stored.</p>`,
    existing ? "Save changes" : "Create user",
    (data, form) => {
      const branchIds = data.getAll('branches');
      if (!branchIds.length) {
        notify("Select at least one branch.");
        return false;
      }
      const name = data.get('name').trim();
      const email = data.get('email').trim().toLowerCase();
      if (people.some((user) => user.id !== existing?.id && user.email.toLowerCase() === email)) {
        const field = form.elements.namedItem('email');
        field.setCustomValidity("This email is already in use.");
        field.reportValidity();
        return false;
      }
      const selectedRole = existing?.role ?? data.get('role');
      if (!Object.hasOwn(allowedCreationRoles(), selectedRole)) {
        notify("This role is not available for user creation.");
        return false;
      }
      const values = { name, email, branchIds, initials: name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase() };
      if (existing) Object.assign(existing, values);
      else people.push({ id: uid(catalogSequence++), role: selectedRole, ...values });
      notify(existing ? "User updated in the demo." : "User created in the demo. No real account or password was stored.");
    },
  );
  $('#modal').classList.add('user-modal');
}

const mapsSearchUrl = (address) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
const mapsLink = (address, text = 'Open in Google Maps') =>
  `<a href="${esc(mapsSearchUrl(address))}" target="_blank" rel="noopener noreferrer">${text}<span class="sr-only"> (opens in a new tab)</span></a>`;

function branchPage() {
  return (
    heading(
      'ORGANIZATION',
      'Branches',
      'Select a branch to view its address and edit its details.',
      button('branch-new', '+ New branch', 'primary'),
    ) +
    `<section class="panel"><div class="table-wrap"><table><thead><tr><th scope="col">Branch name</th><th scope="col">Address</th></tr></thead><tbody>${branches.map((b) => `<tr class="branch-row" data-action="branch-edit" data-id="${b.id}"><td class="branch-cell"><button type="button" class="branch-name" data-action="branch-edit" data-id="${b.id}" aria-label="View address and edit ${esc(b.name)}">${esc(b.name)}</button></td><td class="branch-location">${esc(b.address || 'Address not provided')}</td></tr>`).join('')}</tbody></table></div></section><p class="small muted">Fictional addresses for the prototype presentation.</p>`
  );
}

function updateBranchMap() {
  const preview = $('#branch-map');
  if (!preview) return;
  const address = $('#branch-address').value.trim();
  const pin =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>';
  if (!address) {
    preview.innerHTML = `<div class="branch-map-placeholder">${pin}<p>Enter an address to view its location.</p></div>`;
    return;
  }
  const key = window.HELPDESK_PROTOTYPE_CONFIG?.googleMapsEmbedApiKey?.trim();
  if (key) {
    const url = new URL('https://www.google.com/maps/embed/v1/place');
    url.search = new URLSearchParams({ key, q: address, language: 'en-US' }).toString();
    preview.innerHTML = `<iframe title="Map of the branch address" src="${esc(url.href)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><div class="branch-map-link">${mapsLink(address)}</div>`;
  } else {
    preview.innerHTML = `<div class="branch-map-placeholder">${pin}<strong>${esc(address)}</strong><p>Check the location on Google Maps.</p>${mapsLink(address, 'View location on Google Maps')}</div>`;
  }
}

function branchModal(id) {
  const existing = id ? branches.find((branch) => branch.id === id) : null;
  if (id && !existing) return notify('Branch not found.');
  openModal(
    existing ? 'Branch details' : 'Create branch',
    `<label>Name *<input name="name" required maxlength="200" placeholder="e.g. Downtown Office" value="${esc(existing?.name ?? '')}"></label><label>Full address *<input id="branch-address" name="address" required maxlength="500" placeholder="e.g. 123 Flower Street, Downtown, Cuiaba, MT, Brazil" value="${esc(existing?.address ?? '')}" aria-describedby="branch-address-hint"><span id="branch-address-hint" class="field-hint">Street, number, district, city, and state in one field. Up to 500 characters.</span></label><div id="branch-map" class="branch-map"></div>`,
    existing ? 'Save changes' : 'Create',
    (data) => {
      const name = data.get('name').trim();
      const address = data.get('address').trim();
      if (
        branches.some((b) => b.id !== existing?.id && b.name.toLowerCase() === name.toLowerCase())
      ) {
        notify('A branch with this name already exists.');
        return false;
      }
      if (existing) Object.assign(existing, { name, address });
      else branches.push({ id: uid(catalogSequence++), name, address });
      notify(existing ? 'Branch updated in the demo.' : 'Branch created in the demo.');
    },
  );
  $('#modal').classList.add('branch-modal');
  updateBranchMap();
}

function profileModal() {
  const user = person(currentId());
  openModal(
    'My profile',
    `<section class="profile-section"><h3>User details</h3><div class="fields"><label>Full name<input name="name" required maxlength="200" value="${esc(user.name)}" autocomplete="name"></label><label>Email<input name="email" type="email" required maxlength="255" value="${esc(user.email)}" autocomplete="email"></label><label>New password (optional)<input id="profile-password" name="newPassword" type="password" minlength="5" maxlength="100" placeholder="Leave blank to keep the current password" autocomplete="new-password" aria-describedby="profile-password-hint"></label><label>Confirm new password<input id="profile-password-confirm" name="confirmPassword" type="password" maxlength="100" placeholder="Repeat the new password" autocomplete="new-password" disabled></label></div><p id="profile-password-hint" class="field-hint">Passwords must contain 5–100 characters. Changing your email or password requires signing in again.</p><button class="btn primary" type="submit">Save details</button><p id="profile-feedback" role="status" class="profile-feedback"></p></section><section class="profile-section"><h3>Roles</h3><span class="badge open">${roles[role]}</span><p class="field-hint">Roles are assigned by administrators.</p></section>`,
    'Save details',
    (data, form) => {
      const password = data.get('newPassword') || '';
      const confirmation = $('#profile-password-confirm');
      if (password && password !== data.get('confirmPassword')) {
        confirmation.setCustomValidity('Passwords must match.');
        confirmation.reportValidity();
        return false;
      }
      const name = data.get('name').trim();
      const email = data.get('email').trim().toLowerCase();
      if (people.some((p) => p.id !== user.id && p.email.toLowerCase() === email)) {
        const emailField = form.elements.namedItem('email');
        emailField.setCustomValidity('This email is already in use.');
        emailField.reportValidity();
        return false;
      }
      const credentialsChanged = email !== user.email || Boolean(password);
      Object.assign(user, {
        name,
        email,
        initials: name
          .split(/\s+/)
          .slice(0, 2)
          .map((part) => part[0])
          .join('')
          .toUpperCase(),
      });
      $('#profile-password').value = '';
      confirmation.value = '';
      confirmation.disabled = true;
      confirmation.required = false;
      if (credentialsChanged) {
        $('#modal').close();
        location.hash = '/login';
        notify('Details updated in the demo. Sign in again to continue. No password was stored.');
        return false;
      }
      form.elements.namedItem('name').value = name;
      form.elements.namedItem('email').value = email;
      $('#profile-feedback').textContent = 'Details updated in the demo.';
    },
    { keepOpen: true },
  );
  $('#modal').classList.add('profile-modal');
  $('#modal .modal-actions').innerHTML = button('modal-close', 'Close');
  $('#profile-password').oninput = () => {
    const confirmation = $('#profile-password-confirm');
    const hasPassword = Boolean($('#profile-password').value);
    confirmation.disabled = !hasPassword;
    confirmation.required = hasPassword;
    confirmation.setCustomValidity('');
    if (!hasPassword) confirmation.value = '';
  };
}

function authPage(mode) {
  const info = {
    login: [
      'WELCOME BACK',
      'Sign in to your workspace.',
      'Track your tickets and talk to the team.',
      'Enter the demo',
    ],
    forgot: [
      'RECOVER ACCESS',
      'Forgot your password?',
      'Enter your email to receive recovery instructions.',
      'Send instructions',
    ],
    reset: [
      'A FRESH START',
      'Set your new password.',
      'Use the token sent to your email to recover access.',
      'Reset password',
    ],
  }[mode];
  return `<div class="auth-shell"><section class="auth-intro">${brand()}<div><p class="eyebrow" style="color:#9ddcfc">CONVERSATIONS THAT SOLVE PROBLEMS</p><h2>Support starts<br>with a good connection.</h2><p>A place to ask for help, track support, and find solutions.</p><div class="auth-art" aria-hidden="true"><strong>Ticket received</strong><div></div><div></div><span class="badge open">Ready to help</span></div></div><span class="small">Support center · Helpdesk</span></section><main id="content" class="auth-form" tabindex="-1"><p class="eyebrow">${info[0]}</p><h1>${info[1]}</h1><p class="muted">${info[2]}</p><form id="auth-form" data-mode="${mode}">${mode !== 'reset' ? '<label>Email<input type="email" name="email" required maxlength="255" autocomplete="off" placeholder="you@example.com"></label>' : '<label>Recovery token<input name="token" required autocomplete="off" placeholder="Example token"></label>'}${mode !== 'forgot' ? `<label>${mode === 'reset' ? 'New password' : 'Password'}<input name="password" type="password" required ${mode === 'reset' ? 'minlength="5" maxlength="100"' : ''} autocomplete="${mode === 'login' ? 'off' : 'new-password'}"></label>` : ''}<button class="btn primary" type="submit">${info[3]}</button></form><div class="auth-links">${mode === 'login' ? '<a href="#/forgot">Forgot my password</a>' : '<a href="#/login">Back to login</a>'}${mode === 'forgot' ? '<p><a href="#/reset">I already have a token</a></p>' : ''}</div><div class="info" style="margin-top:28px">Local demo. No credentials are validated or sent. Use fictional information.</div></main></div>`;
}

function render() {
  const route = (location.hash || '#/overview').replace(/^#\//, '').split('?')[0];
  const [section, id] = route.split('/');
  document.title = 'Helpdesk · Prototype';
  if (['login', 'forgot', 'reset'].includes(section)) {
    $('#app').innerHTML = authPage(section);
    return;
  }
  let content;
  let navSection = section;
  if (section === 'overview') content = overview();
  else if (section === 'new') {
    content = newTicket();
    navSection = 'tickets';
  } else if (section === 'tickets' && id) {
    const ticket = visibleTickets().find((t) => t.id === id);
    content = ticket
      ? detail(ticket)
      : '<div class="empty"><strong>Ticket unavailable to this role</strong><a href="#/tickets">Back to tickets</a></div>';
  } else if (section === 'tickets') content = list();
  else if (section === 'pending' && support()) content = pendingPage();
  else if (navAllowed(section) && ['teams', 'categories', 'sla'].includes(section))
    content = catalog(section);
  else if (section === 'users' && manager()) content = usersPage();
  else if (section === 'branches' && role === 'admin') content = branchPage();
  else
    content =
      '<div class="empty"><strong>Page unavailable to this role</strong><a href="#/overview">Go to overview</a></div>';
  $('#app').innerHTML = shell(content, navSection);
}

function openModal(title, content, submitLabel, handler, { keepOpen = false } = {}) {
  const modal = $('#modal');
  modalReturnFocus = document.activeElement;
  modal.className = '';
  modal.setAttribute('aria-labelledby', 'modal-title');
  modal.innerHTML = `<div class="modal-head"><h2 id="modal-title">${title}</h2>${button('modal-close', '×', 'text modal-close', 'aria-label="Close dialog"')}</div><form id="modal-form">${content}<div class="modal-actions">${button('modal-close', 'Cancel')}<button type="submit" class="btn primary">${submitLabel}</button></div></form>`;
  $('#modal-form').onsubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!validateText(form)) return;
    const result = handler(new FormData(form), form);
    if (result === false) return;
    if (!keepOpen) modal.close();
    render();
  };
  modal.showModal();
  const focusTarget = $('input, select, textarea', modal) ?? $('button', modal);
  focusTarget.focus();
}

function validateText(form) {
  for (const field of form.querySelectorAll('input[maxlength], textarea[maxlength]')) {
    if (field.value.length > field.maxLength) {
      field.setCustomValidity(`Use at most ${field.maxLength.toLocaleString('en-US')} characters.`);
      field.reportValidity();
      return false;
    }
  }
  for (const field of form.querySelectorAll('input[required], textarea[required]')) {
    if (!field.value.trim()) {
      field.setCustomValidity('Enter a valid value in this field.');
      field.reportValidity();
      return false;
    }
  }
  return true;
}

function record(t, title, description, isInternal = false) {
  t.history.push({ title, description, isInternal, date: 'Now · demo' });
}

function settlePause(t) {
  t.pauses
    .filter((p) => !p.endedAt)
    .forEach((p) => {
      p.endedAt = 'Now · demo';
    });
}

function pause(t, reason) {
  if (t.slaPolicyId) t.pauses.push({ reason, startedAt: 'Now · demo', endedAt: null });
}

function transition(t, state, title, description) {
  t.status = state;
  t.pendingReason = null;
  record(t, title, description);
  notify(`${title}. Simulated change.`);
}

function workflow(action, t) {
  if (terminal(t)) return;
  if (action === 'start' || action === 'resume') {
    if (!support() || (action === 'start' ? t.status !== 'open' : t.status !== 'pending')) return;
    if (!t.teamId || !t.assignedToId)
      return notify('Select a team and agent before starting or resuming work.');
    settlePause(t);
    transition(
      t,
      'in_progress',
      action === 'start' ? 'Work started' : 'Work resumed',
      'The team is working on the request.',
    );
    render();
    return;
  }
  if (action === 'close') {
    if (t.status !== 'resolved' || t.requesterId !== currentId()) return;
    openModal(
      'Confirm resolution',
      '<p>Has the issue been resolved? Confirming closes the ticket and keeps it available for reference.</p>',
      'Confirm and close',
      () => {
        settlePause(t);
        transition(t, 'closed', 'Resolution confirmed', 'The requester confirmed the resolution.');
      },
    );
    return;
  }
  const config = {
    wait: [
      'Place on hold',
      '<label>Hold reason<select name="pendingReason" required>' +
        enumOptions(
          {
            awaiting_requester: reasons.awaiting_requester,
            awaiting_supplier: reasons.awaiting_supplier,
            scheduled_work: reasons.scheduled_work,
          },
          t.pendingReason ?? '',
          'Select',
        ) +
        '</select></label><p class="field-hint">Only waiting for the requester pauses the SLA.</p>',
      'Reason',
      'reason',
      'Record hold',
    ],
    resolve: [
      'Record resolution',
      '<p>The resolution will be published in the conversation. The requester can confirm it or reopen the ticket.</p>',
      'Resolution',
      'resolution',
      'Publish resolution',
    ],
    reopen: [
      'Reopen ticket',
      '<p>Explain why the resolution did not resolve the issue.</p>',
      'Reason',
      'reason',
      'Reopen',
    ],
    cancel: [
      'Cancel ticket',
      '<p>The ticket will be read-only after cancellation.</p>',
      'Reason',
      'reason',
      'Confirm cancellation',
    ],
    priority: [
      'Change priority',
      '<label>New priority<select name="priority" required>' +
        enumOptions(priorities, t.priority, 'Select') +
        '</select></label><p class="field-hint">Changing priority does not recalculate the existing SLA.</p>',
      'Reason',
      'reason',
      'Save priority',
    ],
  }[action];
  if (!config) return;
  const [title, intro, label, fieldName, submit] = config;
  openModal(
    title,
    `${intro}<label>${label}<textarea name="${fieldName}" required ${fieldName === 'reason' ? 'maxlength="1000"' : ''}></textarea></label>`,
    submit,
    (data) => {
      const text = data.get(fieldName).trim();
      if (action === 'reopen' && (!t.teamId || !t.assignedToId)) {
        notify('Reopening requires a valid team and agent. Ask support to assign the ticket.');
        return false;
      }
      if (action === 'wait') {
        const reason = data.get('pendingReason');
        if (t.pendingReason !== reason) {
          settlePause(t);
          if (reason === 'awaiting_requester') pause(t, reason);
        }
        t.status = 'pending';
        t.pendingReason = reason;
        record(t, reasons[reason], text);
      } else if (action === 'resolve') {
        settlePause(t);
        pause(t, 'awaiting_closure');
        t.resolution = text;
        t.comments.push({
          authorId: currentId(),
          content: text,
          isInternal: false,
          date: 'Now · demo',
        });
        transition(t, 'resolved', 'Resolution recorded', text);
      } else if (action === 'reopen') {
        settlePause(t);
        t.resolution = null;
        transition(t, 'in_progress', 'Ticket reopened', text);
      } else if (action === 'cancel') {
        settlePause(t);
        t.isOverdue = false;
        transition(t, 'cancelled', 'Ticket cancelled', text);
      } else {
        t.priority = data.get('priority');
        record(t, 'Priority changed', `${priorities[t.priority]} · ${text}`, true);
      }
      notify('Change recorded in the demo.');
    },
  );
}

function assignment(t) {
  const memberOptions = (teamId) =>
    options(
      (teams.find((team) => team.id === teamId)?.members ?? []).map((id) => ({
        id,
        name: person(id)?.name ?? 'User unavailable',
      })),
      t.assignedToId,
      'Unassigned',
    );
  openModal(
    'Assign work',
    `<p>Choose a team and one of its members. Starting work is a separate action.</p><label>Team<select name="teamId" id="assign-team">${options(
      teams.filter((team) => team.isActive),
      t.teamId,
      'No team',
    )}</select></label><label>Agent<select name="assignedToId" id="assign-person">${memberOptions(t.teamId)}</select></label>`,
    'Save assignment',
    (data) => {
      t.teamId = data.get('teamId') || null;
      t.assignedToId = data.get('assignedToId') || null;
      if (!t.assignedToId && ['in_progress', 'pending'].includes(t.status)) {
        settlePause(t);
        t.status = 'open';
        t.pendingReason = null;
      }
      record(
        t,
        'Assignment updated',
        `${nameOf(teams, t.teamId, 'No team')} · ${person(t.assignedToId)?.name ?? 'Unassigned'}`,
        true,
      );
      notify('Assignment updated in the demo.');
    },
  );
  $('#assign-team').onchange = (event) => {
    $('#assign-person').innerHTML = memberOptions(event.target.value);
  };
}

function editTicket(t) {
  openModal(
    'Edit ticket',
    `<label>Title<input name="title" required maxlength="200" value="${esc(t.title)}"></label>${descriptionField('ticket', t.description, true, false, 'Describe what happened and its impact on the department.')}<label>Category<select name="categoryId">${options(
      categories.filter((c) => c.isActive),
      t.categoryId,
      'No category',
    )}</select></label><p class="field-hint">Changing the category does not automatically transfer the ticket.</p>`,
    'Save details',
    (data) => {
      t.title = data.get('title').trim();
      t.description = data.get('description').trim();
      t.categoryId = data.get('categoryId') || null;
      record(t, 'Details updated', 'Description and classification updated.', true);
      notify('Details updated in the demo.');
    },
  );
}

function editCatalog(kind, id) {
  const collection = { teams, categories, sla: policies }[kind];
  const existing = collection.find((item) => item.id === id);
  const item = existing ?? {
    name: '',
    description: '',
    priority: 'medium',
    resolutionMinutes: 1440,
    isActive: true,
  };
  const type = { teams: 'team', categories: 'category', sla: 'SLA policy' }[kind];
  openModal(
    `${existing ? 'Edit' : 'Create'} ${type}`,
    `<label>Name<input name="name" value="${esc(item.name)}" required maxlength="120" placeholder="${kind === 'teams' ? 'e.g. Infrastructure' : kind === 'categories' ? 'e.g. Networking and connectivity' : 'e.g. High priority · 8 hours'}"></label>${kind !== 'sla' ? descriptionField('catalog', item.description ?? '', false, false, kind === 'teams' ? 'e.g. Responsible for branch networks, computers, and printers.' : 'e.g. Internet, internal network, and VPN access issues.') : `<label>Priority<select name="priority" required>${enumOptions(priorities, item.priority, 'Select')}</select></label><label>Resolution time (elapsed minutes)<input type="number" name="resolutionMinutes" min="1" max="2147483647" step="1" required value="${item.resolutionMinutes}"></label>`}${
      kind === 'categories'
        ? `<label>Parent category<select name="parentId">${options(
            categories.filter((c) => c.isActive && c.id !== id),
            item.parentId,
            'None',
          )}</select></label><label>Default team<select name="defaultTeamId">${options(
            teams.filter((t) => t.isActive),
            item.defaultTeamId,
            'None',
          )}</select></label>`
        : ''
    }<label class="check"><input name="isActive" type="checkbox" ${item.isActive ? 'checked' : ''}>Active entry</label>`,
    'Save entry',
    (data) => {
      const values = { name: data.get('name').trim(), isActive: data.has('isActive') };
      if (kind !== 'sla') values.description = data.get('description').trim();
      else {
        values.priority = data.get('priority');
        values.resolutionMinutes = Number(data.get('resolutionMinutes'));
      }
      if (kind === 'categories') {
        values.parentId = data.get('parentId') || null;
        values.defaultTeamId = data.get('defaultTeamId') || null;
        let parentId = values.parentId;
        const seen = new Set(id ? [id] : []);
        while (parentId) {
          if (seen.has(parentId)) {
            notify('The hierarchy cannot contain a cycle.');
            return false;
          }
          seen.add(parentId);
          parentId = categories.find((c) => c.id === parentId)?.parentId;
        }
      }
      if (existing) Object.assign(existing, values);
      else
        collection.push({
          id: uid(catalogSequence++),
          ...values,
          ...(kind === 'teams' ? { members: [] } : {}),
        });
      notify('Entry saved in the demo.');
    },
  );
}

function teamMembers(id) {
  const team = teams.find((t) => t.id === id);
  const selected = new Set();
  const available = () => people.filter((p) => p.role !== 'user' && !team.members.includes(p.id));
  const personCard = (p, action) =>
    `<span class="member-person">${avatar(p.id)}<span class="member-identity"><strong>${esc(p.name)}</strong><span>${esc(p.email)}</span><small>${roles[p.role]}</small></span>${action}</span>`;
  const memberMarkup = () =>
    team.members
      .map((memberId) =>
        personCard(
          person(memberId),
          button(
            'remove-member',
            'Remove',
            'compact danger',
            `data-id="${team.id}" data-person="${memberId}"`,
          ),
        ),
      )
      .join('') || '<p class="muted small">This team has no members yet.</p>';
  openModal(
    `Members · ${esc(team.name)}`,
    `<p>Manage current members and select people to add.</p><div class="member-columns"><section class="member-column"><h3>On the team</h3><div id="member-list">${memberMarkup()}</div></section><section class="member-column"><h3>Available users</h3><label>Search by name or email<input id="member-search" type="search" placeholder="e.g. Luiza or luiza.martins" autocomplete="off" maxlength="200"></label><p class="field-hint">Only eligible people who are not already on the team.</p><div id="available-list"></div><p id="member-selection-count" class="small muted" role="status">No users selected.</p></section></div>`,
    'Add selected users',
    () => {
      const ids = [...selected].filter((memberId) => available().some((p) => p.id === memberId));
      if (!ids.length) {
        notify('Select at least one available user.');
        return false;
      }
      team.members.push(...ids);
      notify(`${ids.length} member(s) added in the demo.`);
    },
  );
  $('#modal').classList.add('modal-wide');
  const refreshAvailable = () => {
    const search = $('#member-search').value.trim().toLocaleLowerCase('en-US');
    const matches = available().filter((p) =>
      `${p.name} ${p.email}`.toLocaleLowerCase('en-US').includes(search),
    );
    $('#available-list').innerHTML =
      matches
        .map(
          (p) =>
            `<label class="available-person">${personCard(p, `<input type="checkbox" name="memberIds" value="${p.id}" ${selected.has(p.id) ? 'checked' : ''} aria-label="Selecionar ${esc(p.name)}">`)}</label>`,
        )
        .join('') || '<p class="empty small">No available users match this search.</p>';
    $('#member-selection-count').textContent = selected.size
      ? `${selected.size} user(s) selected.`
      : 'No users selected.';
    $('#modal-form button[type="submit"]').disabled = selected.size === 0;
  };
  $('#member-search').oninput = refreshAvailable;
  $('#available-list').onchange = (event) => {
    if (!event.target.matches('[name="memberIds"]')) return;
    if (event.target.checked) selected.add(event.target.value);
    else selected.delete(event.target.value);
    refreshAvailable();
  };
  $('#member-list').onclick = (event) => {
    const control = event.target.closest('[data-action="remove-member"]');
    if (!control) return;
    const memberId = control.dataset.person;
    if (tickets.some((t) => t.teamId === team.id && t.assignedToId === memberId && !terminal(t)))
      return notify('Transfer or unassign active tickets before removing this member.');
    team.members = team.members.filter((member) => member !== memberId);
    $('#member-list').innerHTML = memberMarkup();
    refreshAvailable();
    render();
    notify('Member removed in the demo.');
  };
  refreshAvailable();
  $('#member-search').focus();
}

document.addEventListener('click', (event) => {
  const ticketRow = event.target.closest('.ticket-row');
  if (ticketRow && !event.target.closest('a, button, input, select, textarea')) {
    location.hash = `/tickets/${ticketRow.dataset.ticketId}`;
    return;
  }
  const tab = event.target.closest('[data-tab]');
  if (tab) {
    detailTab = tab.dataset.tab;
    render();
    $(`#tab-${detailTab}`)?.focus();
    return;
  }
  const control = event.target.closest('[data-action]');
  if (!control || control.disabled) return;
  const { action, id, kind } = control.dataset;
  const ticket = visibleTickets().find((t) => t.id === id);
  if (action === 'modal-close') return $('#modal').close();
  if (action === 'edit-profile') return profileModal();
  if (action === 'user-new' && manager()) return userModal();
  if (action === 'user-edit' && manager()) return userModal(id);
  if (action === 'clear-filters') {
    filters = {
      search: '',
      status: '',
      priority: '',
      branch: '',
      unassigned: false,
      overdue: false,
    };
    listPage = 1;
    render();
  } else if (action === 'prev-page' || action === 'next-page') {
    listPage += action === 'prev-page' ? -1 : 1;
    $('#ticket-results').innerHTML = ticketTable(filteredTickets(), true);
  } else if (action === 'catalog-new' || action === 'catalog-edit') editCatalog(kind, id);
  else if (action === 'members') teamMembers(id);
  else if (action === 'branch-new') branchModal();
  else if (action === 'branch-edit' && role === 'admin') branchModal(id);
  else if (action === 'demo-download')
    notify(
      'Illustrative file: authenticated download will be connected to the API during implementation.',
    );
  else if (ticket) {
    if (action === 'assignment') assignment(ticket);
    else if (action === 'edit-ticket') editTicket(ticket);
    else if (action === 'demo-upload') {
      ticket.attachments.push({
        name: 'sample-document.txt',
        size: '1 KB',
        isInternal: false,
      });
      record(ticket, 'Sample attachment added', 'Fictional file; no content was transferred.');
      render();
      notify('Sample attachment added. No file was uploaded.');
    } else workflow(action, ticket);
  }
});

document.addEventListener('input', (event) => {
  if ('setCustomValidity' in event.target) event.target.setCustomValidity('');
  if (event.target.closest('.profile-modal')) $('#profile-feedback').textContent = '';
  if (event.target.id === 'branch-address') {
    clearTimeout(mapPreviewTimer);
    if (!event.target.value.trim()) updateBranchMap();
    else mapPreviewTimer = setTimeout(updateBranchMap, 600);
  }
  if (event.target.matches('textarea[name="description"]')) {
    event.target.closest('label').querySelector('[data-description-count]').textContent =
      event.target.value.length;
  }
});

document.addEventListener('change', (event) => {
  if (event.target.id === 'role') {
    role = event.target.value;
    listPage = 1;
    render();
  }
  if (event.target.id === 'new-priority')
    $('#new-policy').innerHTML = options(
      policies.filter((p) => p.isActive && p.priority === event.target.value),
      '',
      'No SLA',
    );
  if (event.target.id === 'new-category')
    $('#new-team').value = categories.find((c) => c.id === event.target.value)?.defaultTeamId ?? '';
  if (event.target.name === 'branchId' && $('#new-requester')) {
    const candidates = event.target.value
      ? people.filter((p) => p.id !== currentId() && p.branchIds.includes(event.target.value))
      : [];
    $('#new-requester').innerHTML = options(
      candidates.map((p) => ({ id: p.id, name: `${p.name} · ${p.email}` })),
      '',
      'For myself',
    );
  }
});

document.addEventListener('pointerdown', () =>
  document.documentElement.classList.remove('keyboard-navigation'),
);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Tab') document.documentElement.classList.add('keyboard-navigation');
  if (!event.target.matches?.('[role="tab"]')) return;
  const keys = ['conversation', 'attachments', 'history', 'pauses'];
  if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
  event.preventDefault();
  const next =
    event.key === 'Home'
      ? 0
      : event.key === 'End'
        ? keys.length - 1
        : (keys.indexOf(detailTab) + (event.key === 'ArrowRight' ? 1 : -1) + keys.length) %
          keys.length;
  detailTab = keys[next];
  render();
  $(`#tab-${detailTab}`).focus();
});

document.addEventListener('submit', (event) => {
  const form = event.target;
  if (form.id === 'modal-form') return;
  event.preventDefault();
  if (!validateText(form)) return;
  const data = new FormData(form);
  if (form.id === 'filters') {
    filters = {
      search: data.get('search').trim(),
      status: data.get('status'),
      priority: data.get('priority'),
      branch: data.get('branch'),
      unassigned: data.has('unassigned'),
      overdue: data.has('overdue'),
    };
    listPage = 1;
    render();
  } else if (form.id === 'new-ticket') {
    const requesterId = data.get('requesterId')?.trim() || currentId();
    if (!person(requesterId)) return notify('Select an available person for this branch.');
    const categoryId = data.get('categoryId') || null;
    const number = Math.max(...tickets.map((t) => t.number)) + 1;
    const t = {
      id: uid(number),
      number,
      title: data.get('title').trim(),
      description: data.get('description').trim(),
      requesterId,
      branchId: data.get('branchId'),
      categoryId,
      teamId:
        data.get('teamId') || categories.find((c) => c.id === categoryId)?.defaultTeamId || null,
      assignedToId: null,
      priority: data.get('priority'),
      status: 'open',
      pendingReason: null,
      slaPolicyId: data.get('slaPolicyId') || null,
      relatedTicketId: data.get('relatedTicketId') || null,
      isOverdue: false,
      createdAt: '2026-12-02T14:00:00Z',
      comments: [],
      history: [],
      pauses: [],
      attachments: [],
    };
    record(t, 'Ticket opened', 'Request created in the demo.');
    tickets.unshift(t);
    location.hash = `/tickets/${t.id}`;
    notify(`Ticket #${number} created in the demo.`);
  } else if (form.id === 'comment-form') {
    const t = visibleTickets().find((item) => item.id === form.dataset.id);
    if (!t || terminal(t)) return;
    const isInternal = support() && data.has('isInternal');
    t.comments.push({
      content: data.get('content').trim(),
      isInternal,
      authorId: currentId(),
      date: 'Now · demo',
    });
    if (
      t.requesterId === currentId() &&
      !isInternal &&
      t.status === 'pending' &&
      t.pendingReason === 'awaiting_requester'
    ) {
      settlePause(t);
      transition(t, 'in_progress', 'Work resumed', 'The requester replied to the team.');
    }
    record(
      t,
      isInternal ? 'Internal note published' : 'Message published',
      data.get('content').trim(),
      isInternal,
    );
    render();
    notify('Message published in the demo.');
  } else if (form.id === 'auth-form') {
    const mode = form.dataset.mode;
    form.reset();
    if (mode === 'login') {
      location.hash = '/overview';
      notify('You entered the demo. No real session was created.');
    } else if (mode === 'forgot')
      notify(
        'If an account exists for this email, instructions will be sent. Demo: no email was sent.',
      );
    else {
      location.hash = '/login';
      notify('Password reset simulated. Enter the demo to continue.');
    }
  }
});

$('#modal').addEventListener('close', () => {
  clearTimeout(mapPreviewTimer);
  const wasProfile = $('#modal').classList.contains('profile-modal');
  $('#modal').removeAttribute('aria-labelledby');
  $('#modal').innerHTML = '';
  if (modalReturnFocus?.isConnected) modalReturnFocus.focus();
  else if (wasProfile && $('[data-action="edit-profile"]'))
    $('[data-action="edit-profile"]').focus();
  else $('#content')?.focus({ preventScroll: true });
});
window.addEventListener('hashchange', () => {
  if ($('#modal').open) $('#modal').close();
  detailTab = 'conversation';
  render();
  $('#content')?.focus({ preventScroll: true });
  window.scrollTo(0, 0);
});
render();
