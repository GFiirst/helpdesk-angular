/* Protótipo sem integração. Objetos de apresentação e permissões simplificados. */
'use strict';

const $ = (selector, root = document) => root.querySelector(selector);
const esc = (value = '') =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const uid = (n) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
const statuses = {
  open: 'Aberto',
  in_progress: 'Em atendimento',
  pending: 'Aguardando',
  resolved: 'Resolvido',
  closed: 'Encerrado',
  cancelled: 'Cancelado',
};
const priorities = { low: 'Baixa', medium: 'Média', high: 'Alta', critical: 'Crítica' };
const reasons = {
  awaiting_requester: 'Aguardando solicitante',
  awaiting_supplier: 'Aguardando fornecedor',
  scheduled_work: 'Trabalho agendado',
  awaiting_closure: 'Aguardando confirmação',
};
const roles = {
  user: 'Solicitante',
  agent: 'Atendente',
  manager: 'Gestor',
  admin: 'Administrador',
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
  { id: uid(11), name: 'Centro', address: 'Rua das Flores, 123 — Centro, Cuiabá — MT' },
  {
    id: uid(12),
    name: 'Jardim das Américas',
    address: 'Avenida das Palmeiras, 450 — Jardim das Américas, Cuiabá — MT',
  },
];
const teams = [
  {
    id: uid(21),
    name: 'Infraestrutura',
    description: 'Conectividade, equipamentos e ambiente de trabalho.',
    isActive: true,
    members: [uid(2), uid(3)],
  },
  {
    id: uid(22),
    name: 'Sistemas',
    description: 'Aplicações, acessos e sistemas internos.',
    isActive: true,
    members: [uid(2)],
  },
  {
    id: uid(23),
    name: 'Telefonia',
    description: 'Equipe anterior, preservada para consulta.',
    isActive: false,
    members: [],
  },
];
const categories = [
  {
    id: uid(31),
    name: 'Rede e conectividade',
    description: 'Internet, rede interna e VPN.',
    defaultTeamId: uid(21),
    parentId: null,
    isActive: true,
  },
  {
    id: uid(32),
    name: 'Acesso a sistemas',
    description: 'Permissões e acesso às aplicações.',
    defaultTeamId: uid(22),
    parentId: null,
    isActive: true,
  },
  {
    id: uid(33),
    name: 'Equipamentos',
    description: 'Computadores, monitores e impressoras.',
    defaultTeamId: uid(21),
    parentId: null,
    isActive: true,
  },
];
const policies = [
  {
    id: uid(41),
    name: 'Crítica · 2 horas',
    priority: 'critical',
    resolutionMinutes: 120,
    isActive: true,
  },
  { id: uid(42), name: 'Alta · 8 horas', priority: 'high', resolutionMinutes: 480, isActive: true },
  {
    id: uid(43),
    name: 'Padrão · 24 horas',
    priority: 'medium',
    resolutionMinutes: 1440,
    isActive: true,
  },
  {
    id: uid(44),
    name: 'Baixa · 48 horas',
    priority: 'low',
    resolutionMinutes: 2880,
    isActive: true,
  },
];
const tickets = [
  [
    1048,
    'Sem acesso à rede do financeiro',
    'Desde esta manhã não consigo acessar as pastas compartilhadas e o sistema financeiro. Outros computadores do setor estão conectados normalmente.',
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
    'Liberação de acesso ao ERP',
    'Preciso de acesso ao módulo de compras para acompanhar os pedidos do departamento.',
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
    'Impressora não reconhecida',
    'A impressora do setor deixou de aparecer na lista de dispositivos disponíveis.',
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
    'VPN desconecta durante o uso',
    'A conexão VPN é interrompida durante o acesso remoto.',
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
    'Atualização do aplicativo de vendas',
    'O aplicativo precisa ser atualizado antes da próxima visita aos clientes.',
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
    'Monitor sem imagem',
    'O monitor não apresenta imagem ao ligar o computador.',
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
    'Acesso à pasta de contratos',
    'Solicitação de acesso à pasta compartilhada da equipe.',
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
    'Troca de teclado',
    'Solicitação substituída por uma compra já aprovada pelo setor.',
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
        ? 'Aplicativo atualizado e validado em conjunto com o setor. Pode testar novamente?'
        : null,
    comments: [
      { authorId: uid(requester), content: description, isInternal: false, date: '02 dez · 08:15' },
      ...(assigned
        ? [
            {
              authorId: uid(assigned),
              content:
                status === 'pending'
                  ? 'Pode informar o modelo da impressora e enviar uma captura da mensagem de erro?'
                  : 'Recebi a solicitação. Vou verificar e retorno por aqui.',
              isInternal: false,
              date: '02 dez · 08:32',
            },
          ]
        : []),
      ...(status === 'in_progress'
        ? [
            {
              authorId: uid(2),
              content: 'Verificar a configuração antes de encaminhar para outro nível de suporte.',
              isInternal: true,
              date: '02 dez · 08:45',
            },
          ]
        : []),
      ...(status === 'resolved'
        ? [
            {
              authorId: uid(2),
              content:
                'Aplicativo atualizado e validado em conjunto com o setor. Pode testar novamente?',
              isInternal: false,
              date: '02 dez · 09:00',
            },
          ]
        : []),
    ],
    history: [
      {
        title: 'Chamado aberto',
        description: 'Solicitação recebida e encaminhada para a fila.',
        isInternal: false,
        date: '02 dez · 08:15',
      },
    ],
    pauses:
      status === 'pending'
        ? [{ reason: 'awaiting_requester', startedAt: '02 dez · 09:10', endedAt: null }]
        : status === 'resolved'
          ? [{ reason: 'awaiting_closure', startedAt: '02 dez · 09:00', endedAt: null }]
          : [],
    attachments:
      number === 1048 ? [{ name: 'captura-do-erro.png', size: '184 KB', isInternal: false }] : [],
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
const nameOf = (collection, id, fallback = 'Não definido') =>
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
  new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'America/Cuiaba',
  }).format(new Date(date));
const avatar = (id) =>
  `<span class="avatar" aria-hidden="true">${esc(person(id)?.initials ?? 'US')}</span>`;
const badge = (t) => `<span class="badge ${t.status}">${statuses[t.status]}</span>`;
const options = (items, selected = '', empty = 'Selecione') =>
  `<option value="">${esc(empty)}</option>${items.map((item) => `<option value="${esc(item.id)}" ${item.id === selected ? 'selected' : ''}>${esc(item.name)}</option>`).join('')}`;
const enumOptions = (items, selected = '', empty = 'Todos') =>
  options(
    Object.entries(items).map(([id, name]) => ({ id, name })),
    selected,
    empty,
  );
const button = (action, text, classes = '', attrs = '') =>
  `<button class="btn ${classes}" type="button" data-action="${action}" ${attrs}>${text}</button>`;
const descriptionField = (kind, value = '', required = false, full = false, placeholder = '') => {
  const limit = descriptionLimits[kind];
  return `<label${full ? ' class="field-full"' : ''}>Descrição${required ? ' *' : ''}<textarea name="description" ${required ? 'required' : ''} rows="5" maxlength="${limit}" aria-describedby="description-hint" placeholder="${esc(placeholder)}">${esc(value)}</textarea><span class="field-hint" id="description-hint">Máximo de ${limit.toLocaleString('pt-BR')} caracteres · <span data-description-count>${value.length}</span>/${limit.toLocaleString('pt-BR')}</span></label>`;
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
  '<a class="brand" href="#/overview"><span><strong>Helpdesk</strong><small>Central de atendimento</small></span></a>';
const navigation = [
  ['overview', 'Visão geral'],
  ['tickets', 'Chamados'],
  ['pending', 'Pendências'],
  ['teams', 'Equipes'],
  ['categories', 'Categorias'],
  ['sla', 'Políticas de SLA'],
  ['users', 'Usuários'],
  ['branches', 'Filiais'],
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
  return `<div class="shell"><aside class="sidebar">${brand()}<div class="sidebar-demo"><label><span>Perfil de demonstração</span><select id="role" class="profile-select">${Object.entries(
    roles,
  )
    .map(
      ([key, label]) =>
        `<option value="${key}" ${key === role ? 'selected' : ''}>${label}</option>`,
    )
    .join('')}</select></label></div><nav aria-label="Navegação principal">${navigation
    .filter(([key]) => navAllowed(key))
    .map(
      ([key, name]) =>
        `${key === 'teams' ? '<div class="nav-label">Administração</div>' : ''}<a class="nav-link ${key === section ? 'active' : ''}" href="#/${key}" ${key === section ? 'aria-current="page"' : ''}>${icons[key]}${name}</a>`,
    )
    .join(
      '',
    )}</nav><div class="sidebar-account"><button type="button" class="sidebar-profile" data-action="edit-profile" aria-label="Editar meu perfil: ${esc(user.name)}">${avatar(user.id)}<span class="sidebar-profile-details"><strong>${esc(user.name)}</strong><small>${roles[role]}</small></span></button><a class="sidebar-logout" href="#/login" aria-label="Sair da conta" title="Sair da conta">${icon('<path d="M9 4H4v16h5m5-13 5 5-5 5m-6-5h11"/>')}</a></div></aside><div class="workspace"><main id="content" tabindex="-1">${content}</main></div></div>`;
}

function slaLabel(t) {
  if (!t.slaPolicyId) return '<span class="muted small">Sem SLA</span>';
  if (t.status === 'cancelled') return '<span class="muted small">Não avaliado</span>';
  if (t.status === 'pending' && t.pendingReason === 'awaiting_requester')
    return `<span class="small">Pausado${t.isOverdue ? ' · já atrasado' : ''}</span>`;
  return t.isOverdue
    ? '<span class="late">Prazo excedido</span>'
    : `<span class="on-time">${['resolved', 'closed'].includes(t.status) ? 'Solução no prazo' : 'No prazo'}</span>`;
}

function ticketTable(items, paginated = false) {
  const page = paginated ? items.slice((listPage - 1) * pageSize, listPage * pageSize) : items;
  const rows = page
    .map(
      (t) =>
        `<tr class="ticket-row" data-ticket-id="${t.id}"><td><span class="ticket-no">#${t.number}</span></td><td><a class="ticket-link" href="#/tickets/${t.id}">${esc(t.title)}</a><span class="ticket-meta">${esc(nameOf(categories, t.categoryId))} · ${esc(nameOf(branches, t.branchId))}</span></td><td>${badge(t)}</td><td><span class="priority ${t.priority}">${priorities[t.priority]}</span></td><td><span>${esc(person(t.assignedToId)?.name ?? 'Sem responsável')}</span><span class="ticket-meta">${esc(nameOf(teams, t.teamId))}</span></td><td>${slaLabel(t)}</td></tr>`,
    )
    .join('');
  return `${items.length ? `<div class="table-wrap"><table><caption class="sr-only">Chamados visíveis no perfil selecionado</caption><thead><tr><th scope="col">Número</th><th scope="col">Chamado</th><th scope="col">Estado</th><th scope="col">Prioridade</th><th scope="col">Responsável</th><th scope="col">SLA</th></tr></thead><tbody>${rows}</tbody></table></div>` : '<div class="empty"><strong>Nenhum chamado encontrado</strong>Ajuste os filtros para encontrar outra solicitação.<br><button class="btn" data-action="clear-filters">Limpar filtros</button></div>'}<div class="panel-foot"><span>${paginated ? `${items.length ? (listPage - 1) * pageSize + 1 : 0}–${Math.min(listPage * pageSize, items.length)} de ${items.length}` : `${items.length} chamados`} · dados de demonstração</span>${paginated ? `<div class="actions">${button('prev-page', 'Anterior', 'compact', listPage <= 1 ? 'disabled' : '')}<span>Página ${listPage} de ${Math.max(1, Math.ceil(items.length / pageSize))}</span>${button('next-page', 'Próxima', 'compact', listPage * pageSize >= items.length ? 'disabled' : '')}</div>` : '<a href="#/tickets">Ver todos os chamados</a>'}</div>`;
}

function overview() {
  const items = visibleTickets();
  const stats = [
    ['Na fila', items.filter((t) => t.status === 'open').length, 'Aguardando início'],
    [
      'Em atendimento',
      items.filter((t) => t.status === 'in_progress').length,
      'Trabalho em andamento',
    ],
    ['Aguardando', items.filter((t) => t.status === 'pending').length, 'Com motivo registrado'],
    ['Atrasados', items.filter((t) => t.isOverdue).length, 'Precisam de atenção'],
  ];
  return (
    heading(
      'SEU ESPAÇO DE TRABALHO',
      `Olá, ${esc(person(currentId()).name.split(' ')[0])}.`,
      'Acompanhe as solicitações e continue de onde parou.',
      '<a class="btn primary" href="#/new">+ Novo chamado</a>',
    ) +
    `<p class="small muted">Resumo do conjunto fictício visível neste perfil · referência: 02 dez 2026</p><section class="stats" aria-label="Resumo dos chamados">${stats.map(([label, count, hint], i) => `<article class="stat ${i === 3 ? 'attention' : ''}"><span class="stat-label">${label}</span><strong class="stat-value">${String(count).padStart(2, '0')}</strong><small>${hint}</small></article>`).join('')}</section><section class="panel"><div class="panel-head"><div><h2>Chamados recentes</h2><p>O contexto de cada solicitação, em um só lugar.</p></div><span class="badge open">${roles[role]}</span></div>${ticketTable(items.slice(0, 5))}</section>`
  );
}

function filteredTickets() {
  return visibleTickets().filter(
    (t) =>
      (!filters.search ||
        `${t.number} ${t.title} ${t.description}`
          .toLocaleLowerCase('pt-BR')
          .includes(filters.search.toLocaleLowerCase('pt-BR'))) &&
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
      'CENTRAL DE ATENDIMENTO',
      support() ? 'Todos os chamados' : 'Meus chamados',
      'Encontre a solicitação e acompanhe sua evolução.',
      '<a class="btn primary" href="#/new">+ Novo chamado</a>',
    ) +
    `<section class="panel"><form id="filters"><div class="filter-bar"><label>Buscar chamado<input name="search" placeholder="Título, descrição ou número" value="${esc(filters.search)}" type="search" maxlength="200"></label><label>Estado<select name="status">${enumOptions(statuses, filters.status, 'Todos os estados')}</select></label><label>Prioridade<select name="priority">${enumOptions(priorities, filters.priority, 'Todas')}</select></label><label>Filial<select name="branch">${options(branches, filters.branch, 'Todas as filiais')}</select></label></div><div class="filter-options"><label class="check"><input type="checkbox" name="unassigned" ${filters.unassigned ? 'checked' : ''}>Sem responsável</label><label class="check"><input type="checkbox" name="overdue" ${filters.overdue ? 'checked' : ''}>Somente atrasados</label><button class="btn compact primary" type="submit">Aplicar filtros</button>${button('clear-filters', 'Limpar', 'text compact')}</div></form><div id="ticket-results">${ticketTable(filteredTickets(), true)}</div></section>`
  );
}

function pendingPage() {
  const items = pendingTickets();
  return (
    heading(
      'MEU ATENDIMENTO',
      'Pendências',
      'Somente chamados atribuídos a você que ainda precisam de atendimento.',
    ) +
    `<section class="panel"><div class="panel-head"><div><h2>Minha lista de atendimento</h2><p>${esc(person(currentId()).name)} · abertos, em atendimento e aguardando</p></div><span class="badge open">${items.length} pendência(s)</span></div>${items.length ? ticketTable(items) : '<div class="empty"><strong>Nenhuma pendência por aqui</strong>Você não tem chamados ativos atribuídos neste momento.</div>'}</section>`
  );
}

function newTicket() {
  const related = new URLSearchParams(location.hash.split('?')[1] ?? '').get('related') ?? '';
  return (
    heading(
      'UMA NOVA SOLICITAÇÃO',
      'Como podemos ajudar?',
      'Conte o que aconteceu. Sua solicitação será encaminhada para atendimento.',
    ) +
    `<div class="grid-two"><form id="new-ticket" class="panel"><div class="panel-body"><section class="form-section"><h2>Sobre a solicitação</h2><div class="fields"><label class="field-full">Título *<input name="title" required maxlength="200" placeholder="Ex.: não consigo acessar o sistema financeiro"><span class="field-hint">Um resumo objetivo, com até 200 caracteres.</span></label>${descriptionField('ticket', '', true, true, 'Explique o problema, quando começou e o que você já tentou.')}<label>Filial *<select name="branchId" required>${options(branches, '', 'Selecione sua filial')}</select></label><label>Categoria<select name="categoryId" id="new-category">${options(
      categories.filter((c) => c.isActive),
      '',
      'Sem categoria',
    )}</select></label></div></section><section class="form-section"><h2>Encaminhamento e prazo</h2><div class="fields"><label>Equipe<select name="teamId" id="new-team">${options(
      teams.filter((t) => t.isActive),
      '',
      'Usar sugestão da categoria',
    )}</select></label><label>Prioridade<select name="priority" id="new-priority">${enumOptions(priorities, 'medium', 'Selecione')}</select></label><label class="field-full">Política de SLA<select name="slaPolicyId" id="new-policy">${options(
      policies.filter((p) => p.isActive && p.priority === 'medium'),
      '',
      'Sem SLA',
    )}</select><span class="field-hint">Opcional. Somente políticas compatíveis com a prioridade escolhida.</span></label><label class="field-full">Chamado relacionado<select name="relatedTicketId">${options(
      visibleTickets().map((t) => ({ id: t.id, name: `#${t.number} · ${t.title}` })),
      related,
      'Nenhum',
    )}</select></label>${manager() ? `<label class="field-full">Abrir para outra pessoa<select name="requesterId" id="new-requester">${options([], '', 'Para mim')}</select><span class="field-hint">Selecione primeiro a filial. Pessoas autorizadas serão identificadas por nome e e-mail.</span></label>` : ''}</div></section><div class="form-footer"><a class="btn" href="#/tickets">Cancelar</a><button class="btn primary" type="submit">Criar chamado</button></div></div></form><aside><section class="panel side-note"><p class="eyebrow">UM BOM COMEÇO</p><h2>Ajude a equipe a entender.</h2><ol><li>Descreva o comportamento esperado e o que aconteceu.</li><li>Informe quem foi afetado e desde quando.</li><li>Depois de criar, você poderá conversar e anexar arquivos.</li></ol></section><div class="info">O chamado começa como <strong>Aberto</strong>. Atribuir um atendente e iniciar o trabalho são etapas seguintes.</div></aside></div>`
  );
}

function detail(t) {
  const own = t.requesterId === currentId();
  const active = !terminal(t);
  let actions = '';
  if (support() && active) {
    actions += button('assignment', 'Atribuir / transferir', '', `data-id="${t.id}"`);
    if (t.status === 'open')
      actions += button('start', 'Iniciar atendimento', 'primary', `data-id="${t.id}"`);
    if (t.status === 'pending')
      actions += button('resume', 'Retomar atendimento', 'primary', `data-id="${t.id}"`);
    if (['in_progress', 'pending'].includes(t.status))
      actions +=
        button(
          'wait',
          t.status === 'pending' ? 'Alterar motivo de espera' : 'Colocar em espera',
          '',
          `data-id="${t.id}"`,
        ) + button('resolve', 'Registrar solução', 'primary', `data-id="${t.id}"`);
    actions += button('priority', 'Alterar prioridade', '', `data-id="${t.id}"`);
  }
  if (active && (support() || (own && t.status === 'open')))
    actions += button('edit-ticket', 'Editar dados', '', `data-id="${t.id}"`);
  if (t.status === 'resolved') {
    if (own) actions += button('close', 'Confirmar solução', 'primary', `data-id="${t.id}"`);
    if (own || support()) actions += button('reopen', 'Reabrir chamado', '', `data-id="${t.id}"`);
  }
  if (['open', 'in_progress', 'pending'].includes(t.status) && (own || support()))
    actions += button('cancel', 'Cancelar chamado', 'danger text', `data-id="${t.id}"`);
  if (!active)
    actions = `<a class="btn primary" href="#/new?related=${t.id}">Criar chamado relacionado</a>`;
  const tabs = {
    conversation: 'Conversa',
    attachments: 'Anexos',
    history: 'Histórico',
    pauses: 'Pausas de SLA',
  };
  return `<a class="back-link" href="#/tickets">Todos os chamados</a><div class="detail-heading"><div class="actions"><span class="ticket-no">CHAMADO #${t.number}</span>${badge(t)}</div><h1>${esc(t.title)}</h1><p class="muted small">Aberto por ${esc(person(t.requesterId)?.name ?? 'Usuário')} · ${dateLabel(t.createdAt)}</p></div>${t.status === 'resolved' ? `<div class="info" style="margin-bottom:22px"><strong>Solução registrada.</strong> ${own ? 'Teste a solução e confirme o encerramento ou reabra explicando o que ainda acontece.' : 'A confirmação manual deve ser feita pelo solicitante.'}</div>` : ''}<div class="grid-two"><div><section class="panel"><div class="panel-head"><h2>Descrição da solicitação</h2></div><div class="panel-body"><p class="description">${esc(t.description)}</p></div></section><section class="panel"><div class="tabs" role="tablist" aria-label="Informações do chamado">${Object.entries(
    tabs,
  )
    .map(
      ([key, name]) =>
        `<button class="tab" id="tab-${key}" role="tab" aria-selected="${key === detailTab}" aria-controls="detail-tab" tabindex="${key === detailTab ? '0' : '-1'}" data-tab="${key}" type="button">${name}</button>`,
    )
    .join(
      '',
    )}</div><div class="panel-body" id="detail-tab" role="tabpanel" aria-labelledby="tab-${detailTab}" tabindex="0">${tabContent(t)}</div></section></div><aside><section class="panel"><div class="panel-head"><h2>Detalhes do chamado</h2></div><div class="panel-body"><dl class="detail-list">${[
    ['Prioridade', priorities[t.priority]],
    ['Filial', nameOf(branches, t.branchId)],
    ['Categoria', nameOf(categories, t.categoryId)],
    ['Equipe', nameOf(teams, t.teamId)],
    ['Responsável', person(t.assignedToId)?.name ?? 'Sem responsável'],
  ]
    .map(([label, value]) => `<div><dt>${label}</dt><dd>${esc(value)}</dd></div>`)
    .join(
      '',
    )}</dl><div class="sla-box"><strong>${slaLabel(t)}</strong><p>${t.slaPolicyId ? `${esc(nameOf(policies, t.slaPolicyId))}<br>${t.pendingReason ? esc(reasons[t.pendingReason]) : t.status === 'resolved' ? 'Aguardando confirmação do solicitante' : 'Prazo de solução em horas corridas'}<br>Indicadores ilustrativos; cálculo real pela API.` : 'Este chamado foi aberto sem prazo de SLA.'}</p></div><div class="side-actions">${actions}</div>${!own && t.status === 'resolved' ? '<p class="small muted" style="margin-top:18px">No seletor de perfil, use Solicitante para experimentar a confirmação dos chamados de Ana Souza.</p>' : ''}</div></section></aside></div>`;
}

function tabContent(t) {
  if (detailTab === 'conversation')
    return `${t.comments
      .filter((c) => !c.isInternal || support())
      .map(
        (c) =>
          `<article class="message ${c.isInternal ? 'internal' : ''}">${avatar(c.authorId)}<div class="bubble"><strong>${esc(person(c.authorId)?.name ?? 'Usuário')}</strong><small>${esc(c.date)}${c.isInternal ? ' · Nota interna · somente suporte' : ' · Mensagem pública'}</small><p>${esc(c.content)}</p></div></article>`,
      )
      .join(
        '',
      )}${terminal(t) ? '<div class="info">Chamado finalizado. A conversa fica disponível para consulta.</div>' : `<form id="comment-form" class="comment-form" data-id="${t.id}"><label>Sua mensagem<textarea name="content" required placeholder="Escreva uma atualização para este chamado."></textarea></label><div class="comment-bottom">${support() ? '<label class="check"><input name="isInternal" type="checkbox">Nota interna · somente suporte</label>' : '<span class="small muted">Mensagem visível ao suporte</span>'}<button class="btn primary" type="submit">Enviar mensagem</button></div></form>`}`;
  if (detailTab === 'attachments')
    return `<p class="small muted">Arquivos ilustrativos. O protótipo não lê nem transfere arquivos.</p>${t.attachments.length ? t.attachments.map((a) => `<div class="panel-head"><div><strong class="text-wrap">${esc(a.name)}</strong><p>${esc(a.size)} · público</p></div>${button('demo-download', 'Baixar', 'compact')}</div>`).join('') : '<div class="empty"><strong>Nenhum anexo</strong>Capturas e documentos poderão ser enviados após a integração.</div>'}${!terminal(t) ? button('demo-upload', 'Anexar arquivo de exemplo', '', `data-id="${t.id}"`) : ''}`;
  if (detailTab === 'history')
    return t.history
      .filter((e) => support() || !e.isInternal)
      .slice()
      .reverse()
      .map(
        (e) =>
          `<article class="event"><strong>${esc(e.title)}</strong><p>${esc(e.description)}</p><span class="small muted">${esc(e.date)}${e.isInternal ? ' · Somente suporte' : ''}</span></article>`,
      )
      .join('');
  return `<div class="info" style="margin-bottom:22px">Intervalos somente para consulta. A pausa é controlada pelo fluxo de atendimento.</div>${t.pauses.length ? t.pauses.map((p) => `<article class="event"><strong>${esc(reasons[p.reason])}</strong><p>Início: ${esc(p.startedAt)}<br>Fim: ${esc(p.endedAt ?? 'Em aberto')}</p></article>`).join('') : '<div class="empty"><strong>Nenhuma pausa registrada</strong>Esperas por fornecedor e agendamento não pausam o SLA.</div>'}`;
}

function catalog(kind) {
  const config = {
    teams: [
      'EQUIPES DE SUPORTE',
      'Pessoas que resolvem juntas.',
      'Organize as filas e os responsáveis pelo atendimento.',
      teams,
      'Nova equipe',
    ],
    categories: [
      'CATEGORIAS',
      'Um lugar para cada assunto.',
      'Classifique as solicitações e sugira a equipe de destino.',
      categories,
      'Nova categoria',
    ],
    sla: [
      'POLÍTICAS DE SLA',
      'Prazos claros para resolver.',
      'Defina o tempo de solução de novos chamados por prioridade.',
      policies,
      'Nova política',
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
      ? '<div class="info" style="margin-bottom:24px">Os prazos usam <strong>minutos corridos</strong>. Alterações valem para novas aplicações; chamados existentes mantêm o prazo copiado.</div>'
      : '') +
    `<div class="catalog-grid">${data.map((item) => `<article class="panel catalog-card"><span class="badge ${item.isActive ? 'active' : 'inactive'}">${item.isActive ? 'Ativa' : 'Inativa'}</span><h2>${esc(item.name)}</h2><p>${kind === 'sla' ? `${priorities[item.priority]} · ${item.resolutionMinutes} minutos (${Number((item.resolutionMinutes / 60).toFixed(2))} h)` : esc(item.description || 'Sem descrição')}</p>${kind === 'categories' ? `<p>Equipe padrão: <strong>${esc(nameOf(teams, item.defaultTeamId, 'Nenhuma'))}</strong><br>Categoria pai: ${esc(nameOf(categories, item.parentId, 'Nenhuma'))}</p>` : ''}${kind === 'teams' ? `<p>${item.members.length} membro(s) na equipe</p>` : ''}<div class="actions">${button('catalog-edit', 'Editar', 'compact', `data-kind="${kind}" data-id="${item.id}"`)}${kind === 'teams' ? button('members', 'Ver membros', 'compact text', `data-id="${item.id}"`) : ''}</div></article>`).join('')}</div>`
  );
}

function usersPage() {
  const visibleUsers = people.filter((user) => Object.hasOwn(allowedCreationRoles(), user.role));
  return heading("PESSOAS E ACESSOS", "Usuários", "Selecione um usuário para editar seus dados e filiais de acesso.", button('user-new', "+ Novo usuário", 'primary')) +
    `<section class="panel"><div class="table-wrap"><table><thead><tr><th scope="col">Nome completo</th><th scope="col">E-mail</th><th scope="col">Perfil de acesso</th><th scope="col">Filiais</th></tr></thead><tbody>${visibleUsers.map((user) => `<tr class="user-row" data-action="user-edit" data-id="${user.id}"><td><button type="button" class="user-name" data-action="user-edit" data-id="${user.id}">${esc(user.name)}</button></td><td>${esc(user.email)}</td><td>${esc(roles[user.role])}</td><td>${esc(user.branchIds.map((id) => branches.find((branch) => branch.id === id)?.name).filter(Boolean).join(', ') || "Nenhuma filial associada")}</td></tr>`).join('') || '<tr><td colspan="4" class="empty">Nenhum usuário disponível.</td></tr>'}</tbody></table></div></section><p class="small muted">Usuários fictícios. As alterações ficam apenas na memória até recarregar.</p>`;
}

function userModal(id) {
  if (!manager()) return;
  const existing = id ? people.find((user) => user.id === id) : null;
  if (id && (!existing || !Object.hasOwn(allowedCreationRoles(), existing.role))) return notify("Você não pode editar este usuário.");
  openModal(
    existing ? "Editar usuário" : "Criar usuário",
    `<div class="fields"><label class="field-full">Nome completo *<input name="name" required maxlength="200" autocomplete="off" value="${esc(existing?.name ?? '')}"></label><label class="field-full">E-mail *<input name="email" type="email" required maxlength="255" autocomplete="off" value="${esc(existing?.email ?? '')}"></label>${existing ? `<div class="field-full"><strong>Perfil de acesso</strong><p>${esc(roles[existing.role])}</p><p class="field-hint">O perfil é definido na criação da conta.</p></div>` : `<label class="field-full">Perfil de acesso *<select name="role" required>${enumOptions(allowedCreationRoles(), 'user')}</select></label><label class="field-full">Senha inicial *<input name="password" type="password" required minlength="6" maxlength="100" autocomplete="new-password"></label>`}<fieldset class="field-full"><legend>Filiais de acesso *</legend>${branches.map((branch) => `<label class="check" style="margin:12px 0"><input name="branches" type="checkbox" value="${branch.id}" ${existing?.branchIds.includes(branch.id) ? 'checked' : ''}>${esc(branch.name)}</label>`).join('')}</fieldset></div><p class="field-hint">Use dados fictícios. Nenhuma conta real ou senha é armazenada.</p>`,
    existing ? "Salvar alterações" : "Criar usuário",
    (data, form) => {
      const branchIds = data.getAll('branches');
      if (!branchIds.length) {
        notify("Selecione pelo menos uma filial.");
        return false;
      }
      const name = data.get('name').trim();
      const email = data.get('email').trim().toLowerCase();
      if (people.some((user) => user.id !== existing?.id && user.email.toLowerCase() === email)) {
        const field = form.elements.namedItem('email');
        field.setCustomValidity("Este e-mail já está em uso.");
        field.reportValidity();
        return false;
      }
      const selectedRole = existing?.role ?? data.get('role');
      if (!Object.hasOwn(allowedCreationRoles(), selectedRole)) {
        notify("Esse perfil não está disponível para criação.");
        return false;
      }
      const values = { name, email, branchIds, initials: name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase() };
      if (existing) Object.assign(existing, values);
      else people.push({ id: uid(catalogSequence++), role: selectedRole, ...values });
      notify(existing ? "Usuário atualizado na demonstração." : "Usuário criado na demonstração. Nenhuma conta real ou senha foi armazenada.");
    },
  );
  $('#modal').classList.add('user-modal');
}

const mapsSearchUrl = (address) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
const mapsLink = (address, text = 'Abrir no Google Maps') =>
  `<a href="${esc(mapsSearchUrl(address))}" target="_blank" rel="noopener noreferrer">${text}<span class="sr-only"> (abre em nova aba)</span></a>`;

function branchPage() {
  return (
    heading(
      'ORGANIZAÇÃO',
      'Filiais',
      'Selecione uma filial para consultar o endereço e editar suas informações.',
      button('branch-new', '+ Nova filial', 'primary'),
    ) +
    `<section class="panel"><div class="table-wrap"><table><thead><tr><th scope="col">Nome da filial</th><th scope="col">Endereço</th></tr></thead><tbody>${branches.map((b) => `<tr class="branch-row" data-action="branch-edit" data-id="${b.id}"><td class="branch-cell"><button type="button" class="branch-name" data-action="branch-edit" data-id="${b.id}" aria-label="Ver endereço e editar ${esc(b.name)}">${esc(b.name)}</button></td><td class="branch-location">${esc(b.address || 'Endereço não informado')}</td></tr>`).join('')}</tbody></table></div></section><p class="small muted">Endereços fictícios para apresentação do protótipo.</p>`
  );
}

function updateBranchMap() {
  const preview = $('#branch-map');
  if (!preview) return;
  const address = $('#branch-address').value.trim();
  const pin =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>';
  if (!address) {
    preview.innerHTML = `<div class="branch-map-placeholder">${pin}<p>Digite um endereço para visualizar a localização.</p></div>`;
    return;
  }
  const key = window.HELPDESK_PROTOTYPE_CONFIG?.googleMapsEmbedApiKey?.trim();
  if (key) {
    const url = new URL('https://www.google.com/maps/embed/v1/place');
    url.search = new URLSearchParams({ key, q: address, language: 'pt-BR' }).toString();
    preview.innerHTML = `<iframe title="Mapa do endereço da filial" src="${esc(url.href)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><div class="branch-map-link">${mapsLink(address)}</div>`;
  } else {
    preview.innerHTML = `<div class="branch-map-placeholder">${pin}<strong>${esc(address)}</strong><p>Confira a localização no Google Maps.</p>${mapsLink(address, 'Ver localização no Google Maps')}</div>`;
  }
}

function branchModal(id) {
  const existing = id ? branches.find((branch) => branch.id === id) : null;
  if (id && !existing) return notify('Filial não encontrada.');
  openModal(
    existing ? 'Detalhes da filial' : 'Cadastrar filial',
    `<label>Nome *<input name="name" required maxlength="200" placeholder="Ex.: Unidade Centro" value="${esc(existing?.name ?? '')}"></label><label>Endereço completo *<input id="branch-address" name="address" required maxlength="500" placeholder="Ex.: Rua das Flores, 123 — Centro, Cuiabá — MT" value="${esc(existing?.address ?? '')}" aria-describedby="branch-address-hint"><span id="branch-address-hint" class="field-hint">Rua, número, bairro, cidade e UF em um único campo. Até 500 caracteres.</span></label><div id="branch-map" class="branch-map"></div>`,
    existing ? 'Salvar alterações' : 'Cadastrar',
    (data) => {
      const name = data.get('name').trim();
      const address = data.get('address').trim();
      if (
        branches.some((b) => b.id !== existing?.id && b.name.toLowerCase() === name.toLowerCase())
      ) {
        notify('Já existe uma filial com esse nome.');
        return false;
      }
      if (existing) Object.assign(existing, { name, address });
      else branches.push({ id: uid(catalogSequence++), name, address });
      notify(existing ? 'Filial atualizada na demonstração.' : 'Filial criada na demonstração.');
    },
  );
  $('#modal').classList.add('branch-modal');
  updateBranchMap();
}

function profileModal() {
  const user = person(currentId());
  openModal(
    'Meu perfil',
    `<section class="profile-section"><h3>Dados do usuário</h3><div class="fields"><label>Nome completo<input name="name" required maxlength="200" value="${esc(user.name)}" autocomplete="name"></label><label>E-mail<input name="email" type="email" required maxlength="255" value="${esc(user.email)}" autocomplete="email"></label><label>Nova senha (opcional)<input id="profile-password" name="newPassword" type="password" minlength="5" maxlength="100" placeholder="Deixe em branco para manter a atual" autocomplete="new-password" aria-describedby="profile-password-hint"></label><label>Confirmar nova senha<input id="profile-password-confirm" name="confirmPassword" type="password" maxlength="100" placeholder="Repita a nova senha" autocomplete="new-password" disabled></label></div><p id="profile-password-hint" class="field-hint">Senha de 5 a 100 caracteres. Alterar e-mail ou senha exige entrar novamente.</p><button class="btn primary" type="submit">Salvar dados</button><p id="profile-feedback" role="status" class="profile-feedback"></p></section><section class="profile-section"><h3>Papéis</h3><span class="badge open">${roles[role]}</span><p class="field-hint">Os papéis são definidos pela administração.</p></section>`,
    'Salvar dados',
    (data, form) => {
      const password = data.get('newPassword') || '';
      const confirmation = $('#profile-password-confirm');
      if (password && password !== data.get('confirmPassword')) {
        confirmation.setCustomValidity('As senhas precisam ser iguais.');
        confirmation.reportValidity();
        return false;
      }
      const name = data.get('name').trim();
      const email = data.get('email').trim().toLowerCase();
      if (people.some((p) => p.id !== user.id && p.email.toLowerCase() === email)) {
        const emailField = form.elements.namedItem('email');
        emailField.setCustomValidity('Este e-mail já está em uso.');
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
        notify(
          'Dados atualizados na demonstração. Entre novamente para continuar. Nenhuma senha foi armazenada.',
        );
        return false;
      }
      form.elements.namedItem('name').value = name;
      form.elements.namedItem('email').value = email;
      $('#profile-feedback').textContent = 'Dados atualizados na demonstração.';
    },
    { keepOpen: true },
  );
  $('#modal').classList.add('profile-modal');
  $('#modal .modal-actions').innerHTML = button('modal-close', 'Fechar');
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
      'BEM-VINDO DE VOLTA',
      'Entre no seu workspace.',
      'Acompanhe seus chamados e converse com a equipe.',
      'Entrar na demonstração',
    ],
    forgot: [
      'RECUPERAR ACESSO',
      'Esqueceu sua senha?',
      'Informe seu e-mail para receber as instruções de recuperação.',
      'Enviar instruções',
    ],
    reset: [
      'NOVO COMEÇO',
      'Defina sua nova senha.',
      'Use o token recebido por e-mail para recuperar o acesso.',
      'Redefinir senha',
    ],
  }[mode];
  return `<div class="auth-shell"><section class="auth-intro">${brand()}<div><p class="eyebrow" style="color:#9ddcfc">CONVERSAS QUE RESOLVEM</p><h2>O suporte começa<br>com uma boa conexão.</h2><p>Um espaço para pedir ajuda, acompanhar o atendimento e encontrar soluções.</p><div class="auth-art" aria-hidden="true"><strong>Chamado recebido</strong><div></div><div></div><span class="badge open">Pronto para atender</span></div></div><span class="small">Central de atendimento · Helpdesk</span></section><main id="content" class="auth-form" tabindex="-1"><p class="eyebrow">${info[0]}</p><h1>${info[1]}</h1><p class="muted">${info[2]}</p><form id="auth-form" data-mode="${mode}">${mode !== 'reset' ? '<label>E-mail<input type="email" name="email" required maxlength="255" autocomplete="off" placeholder="voce@empresa.com.br"></label>' : '<label>Token de recuperação<input name="token" required autocomplete="off" placeholder="Token de exemplo"></label>'}${mode !== 'forgot' ? `<label>${mode === 'reset' ? 'Nova senha' : 'Senha'}<input name="password" type="password" required ${mode === 'reset' ? 'minlength="5" maxlength="100"' : ''} autocomplete="${mode === 'login' ? 'off' : 'new-password'}"></label>` : ''}<button class="btn primary" type="submit">${info[3]}</button></form><div class="auth-links">${mode === 'login' ? '<a href="#/forgot">Esqueci minha senha</a>' : '<a href="#/login">Voltar para entrar</a>'}${mode === 'forgot' ? '<p><a href="#/reset">Já tenho um token</a></p>' : ''}</div><div class="info" style="margin-top:28px">Demonstração local. Nenhuma credencial é validada ou enviada. Use informações fictícias.</div></main></div>`;
}

function render() {
  const route = (location.hash || '#/overview').replace(/^#\//, '').split('?')[0];
  const [section, id] = route.split('/');
  document.title = 'Helpdesk · Protótipo';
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
      : '<div class="empty"><strong>Chamado indisponível neste perfil</strong><a href="#/tickets">Voltar para os chamados</a></div>';
  } else if (section === 'tickets') content = list();
  else if (section === 'pending' && support()) content = pendingPage();
  else if (navAllowed(section) && ['teams', 'categories', 'sla'].includes(section))
    content = catalog(section);
  else if (section === 'users' && manager()) content = usersPage();
  else if (section === 'branches' && role === 'admin') content = branchPage();
  else
    content =
      '<div class="empty"><strong>Página indisponível neste perfil</strong><a href="#/overview">Ir para a visão geral</a></div>';
  $('#app').innerHTML = shell(content, navSection);
}

function openModal(title, content, submitLabel, handler, { keepOpen = false } = {}) {
  const modal = $('#modal');
  modalReturnFocus = document.activeElement;
  modal.className = '';
  modal.setAttribute('aria-labelledby', 'modal-title');
  modal.innerHTML = `<div class="modal-head"><h2 id="modal-title">${title}</h2>${button('modal-close', '×', 'text modal-close', 'aria-label="Fechar diálogo"')}</div><form id="modal-form">${content}<div class="modal-actions">${button('modal-close', 'Cancelar')}<button type="submit" class="btn primary">${submitLabel}</button></div></form>`;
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
      field.setCustomValidity(
        `Use no máximo ${field.maxLength.toLocaleString('pt-BR')} caracteres.`,
      );
      field.reportValidity();
      return false;
    }
  }
  for (const field of form.querySelectorAll('input[required], textarea[required]')) {
    if (!field.value.trim()) {
      field.setCustomValidity('Preencha este campo com um conteúdo válido.');
      field.reportValidity();
      return false;
    }
  }
  return true;
}

function record(t, title, description, isInternal = false) {
  t.history.push({ title, description, isInternal, date: 'Agora · demonstração' });
}

function settlePause(t) {
  t.pauses
    .filter((p) => !p.endedAt)
    .forEach((p) => {
      p.endedAt = 'Agora · demonstração';
    });
}

function pause(t, reason) {
  if (t.slaPolicyId) t.pauses.push({ reason, startedAt: 'Agora · demonstração', endedAt: null });
}

function transition(t, state, title, description) {
  t.status = state;
  t.pendingReason = null;
  record(t, title, description);
  notify(`${title}. Alteração simulada.`);
}

function workflow(action, t) {
  if (terminal(t)) return;
  if (action === 'start' || action === 'resume') {
    if (!support() || (action === 'start' ? t.status !== 'open' : t.status !== 'pending')) return;
    if (!t.teamId || !t.assignedToId)
      return notify('Defina uma equipe e um atendente antes de iniciar ou retomar.');
    settlePause(t);
    transition(
      t,
      'in_progress',
      action === 'start' ? 'Atendimento iniciado' : 'Atendimento retomado',
      'A equipe está trabalhando na solicitação.',
    );
    render();
    return;
  }
  if (action === 'close') {
    if (t.status !== 'resolved' || t.requesterId !== currentId()) return;
    openModal(
      'Confirmar solução',
      '<p>O problema foi resolvido? Ao confirmar, o chamado será encerrado e ficará disponível para consulta.</p>',
      'Confirmar e encerrar',
      () => {
        settlePause(t);
        transition(t, 'closed', 'Solução confirmada', 'O solicitante confirmou a solução.');
      },
    );
    return;
  }
  const config = {
    wait: [
      'Colocar em espera',
      '<label>Motivo de espera<select name="pendingReason" required>' +
        enumOptions(
          {
            awaiting_requester: reasons.awaiting_requester,
            awaiting_supplier: reasons.awaiting_supplier,
            scheduled_work: reasons.scheduled_work,
          },
          t.pendingReason ?? '',
          'Selecione',
        ) +
        '</select></label><p class="field-hint">Somente aguardar o solicitante pausa o SLA.</p>',
      'Justificativa',
      'reason',
      'Registrar espera',
    ],
    resolve: [
      'Registrar solução',
      '<p>A solução será publicada na conversa. O solicitante poderá confirmar ou reabrir.</p>',
      'Solução',
      'resolution',
      'Publicar solução',
    ],
    reopen: [
      'Reabrir chamado',
      '<p>Explique por que a solução não resolveu o problema.</p>',
      'Justificativa',
      'reason',
      'Reabrir',
    ],
    cancel: [
      'Cancelar chamado',
      '<p>O chamado ficará somente para consulta após o cancelamento.</p>',
      'Justificativa',
      'reason',
      'Confirmar cancelamento',
    ],
    priority: [
      'Alterar prioridade',
      '<label>Nova prioridade<select name="priority" required>' +
        enumOptions(priorities, t.priority, 'Selecione') +
        '</select></label><p class="field-hint">Alterar a prioridade não recalcula o SLA já aplicado.</p>',
      'Justificativa',
      'reason',
      'Salvar prioridade',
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
        notify(
          'A reabertura exige equipe e atendente válidos. Solicite ao suporte uma atribuição.',
        );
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
          date: 'Agora · demonstração',
        });
        transition(t, 'resolved', 'Solução registrada', text);
      } else if (action === 'reopen') {
        settlePause(t);
        t.resolution = null;
        transition(t, 'in_progress', 'Chamado reaberto', text);
      } else if (action === 'cancel') {
        settlePause(t);
        t.isOverdue = false;
        transition(t, 'cancelled', 'Chamado cancelado', text);
      } else {
        t.priority = data.get('priority');
        record(t, 'Prioridade alterada', `${priorities[t.priority]} · ${text}`, true);
      }
      notify('Alteração registrada na demonstração.');
    },
  );
}

function assignment(t) {
  const memberOptions = (teamId) =>
    options(
      (teams.find((team) => team.id === teamId)?.members ?? []).map((id) => ({
        id,
        name: person(id)?.name ?? 'Usuário indisponível',
      })),
      t.assignedToId,
      'Sem responsável',
    );
  openModal(
    'Atribuir atendimento',
    `<p>Escolha a equipe e um de seus membros. Iniciar o atendimento é uma ação separada.</p><label>Equipe<select name="teamId" id="assign-team">${options(
      teams.filter((team) => team.isActive),
      t.teamId,
      'Sem equipe',
    )}</select></label><label>Atendente<select name="assignedToId" id="assign-person">${memberOptions(t.teamId)}</select></label>`,
    'Salvar atribuição',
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
        'Atribuição atualizada',
        `${nameOf(teams, t.teamId, 'Sem equipe')} · ${person(t.assignedToId)?.name ?? 'Sem responsável'}`,
        true,
      );
      notify('Atribuição atualizada na demonstração.');
    },
  );
  $('#assign-team').onchange = (event) => {
    $('#assign-person').innerHTML = memberOptions(event.target.value);
  };
}

function editTicket(t) {
  openModal(
    'Editar chamado',
    `<label>Título<input name="title" required maxlength="200" value="${esc(t.title)}"></label>${descriptionField('ticket', t.description, true, false, 'Descreva o que aconteceu e o impacto para o setor.')}<label>Categoria<select name="categoryId">${options(
      categories.filter((c) => c.isActive),
      t.categoryId,
      'Sem categoria',
    )}</select></label><p class="field-hint">Mudar a categoria não transfere automaticamente o chamado.</p>`,
    'Salvar dados',
    (data) => {
      t.title = data.get('title').trim();
      t.description = data.get('description').trim();
      t.categoryId = data.get('categoryId') || null;
      record(t, 'Dados atualizados', 'Descrição e classificação revisadas.', true);
      notify('Dados atualizados na demonstração.');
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
  const type = { teams: 'equipe', categories: 'categoria', sla: 'política de SLA' }[kind];
  openModal(
    `${existing ? 'Editar' : 'Criar'} ${type}`,
    `<label>Nome<input name="name" value="${esc(item.name)}" required maxlength="120" placeholder="${kind === 'teams' ? 'Ex.: Infraestrutura' : kind === 'categories' ? 'Ex.: Rede e conectividade' : 'Ex.: Alta prioridade · 8 horas'}"></label>${kind !== 'sla' ? descriptionField('catalog', item.description ?? '', false, false, kind === 'teams' ? 'Ex.: Responsável por redes, computadores e impressoras das filiais.' : 'Ex.: Problemas de acesso à internet, rede interna e VPN.') : `<label>Prioridade<select name="priority" required>${enumOptions(priorities, item.priority, 'Selecione')}</select></label><label>Tempo de solução (minutos corridos)<input type="number" name="resolutionMinutes" min="1" max="2147483647" step="1" required value="${item.resolutionMinutes}"></label>`}${
      kind === 'categories'
        ? `<label>Categoria pai<select name="parentId">${options(
            categories.filter((c) => c.isActive && c.id !== id),
            item.parentId,
            'Nenhuma',
          )}</select></label><label>Equipe padrão<select name="defaultTeamId">${options(
            teams.filter((t) => t.isActive),
            item.defaultTeamId,
            'Nenhuma',
          )}</select></label>`
        : ''
    }<label class="check"><input name="isActive" type="checkbox" ${item.isActive ? 'checked' : ''}>Cadastro ativo</label>`,
    'Salvar cadastro',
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
            notify('A hierarquia não pode formar um ciclo.');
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
      notify('Cadastro salvo na demonstração.');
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
            'Remover',
            'compact danger',
            `data-id="${team.id}" data-person="${memberId}"`,
          ),
        ),
      )
      .join('') || '<p class="muted small">Esta equipe ainda não tem membros.</p>';
  openModal(
    `Membros · ${esc(team.name)}`,
    `<p>Gerencie os membros atuais e selecione as pessoas que deseja adicionar.</p><div class="member-columns"><section class="member-column"><h3>Na equipe</h3><div id="member-list">${memberMarkup()}</div></section><section class="member-column"><h3>Usuários disponíveis</h3><label>Pesquisar por nome ou e-mail<input id="member-search" type="search" placeholder="Ex.: Luiza ou luiza.martins" autocomplete="off" maxlength="200"></label><p class="field-hint">Somente pessoas elegíveis, ainda fora da equipe.</p><div id="available-list"></div><p id="member-selection-count" class="small muted" role="status">Nenhum usuário selecionado.</p></section></div>`,
    'Adicionar selecionados',
    () => {
      const ids = [...selected].filter((memberId) => available().some((p) => p.id === memberId));
      if (!ids.length) {
        notify('Selecione pelo menos um usuário disponível.');
        return false;
      }
      team.members.push(...ids);
      notify(`${ids.length} membro(s) adicionado(s) na demonstração.`);
    },
  );
  $('#modal').classList.add('modal-wide');
  const refreshAvailable = () => {
    const search = $('#member-search').value.trim().toLocaleLowerCase('pt-BR');
    const matches = available().filter((p) =>
      `${p.name} ${p.email}`.toLocaleLowerCase('pt-BR').includes(search),
    );
    $('#available-list').innerHTML =
      matches
        .map(
          (p) =>
            `<label class="available-person">${personCard(p, `<input type="checkbox" name="memberIds" value="${p.id}" ${selected.has(p.id) ? 'checked' : ''} aria-label="Selecionar ${esc(p.name)}">`)}</label>`,
        )
        .join('') || '<p class="empty small">Nenhum usuário disponível para esta pesquisa.</p>';
    $('#member-selection-count').textContent = selected.size
      ? `${selected.size} usuário(s) selecionado(s).`
      : 'Nenhum usuário selecionado.';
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
      return notify(
        'Transfira ou remova a atribuição dos chamados ativos antes de remover este membro.',
      );
    team.members = team.members.filter((member) => member !== memberId);
    $('#member-list').innerHTML = memberMarkup();
    refreshAvailable();
    render();
    notify('Membro removido na demonstração.');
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
    notify('Arquivo ilustrativo: o download autenticado será conectado à API na implementação.');
  else if (ticket) {
    if (action === 'assignment') assignment(ticket);
    else if (action === 'edit-ticket') editTicket(ticket);
    else if (action === 'demo-upload') {
      ticket.attachments.push({
        name: 'documento-de-exemplo.txt',
        size: '1 KB',
        isInternal: false,
      });
      record(
        ticket,
        'Anexo de exemplo adicionado',
        'Arquivo fictício; nenhum conteúdo foi transferido.',
      );
      render();
      notify('Anexo ilustrativo adicionado. Nenhum arquivo foi enviado.');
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
      'Sem SLA',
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
      'Para mim',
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
    if (!person(requesterId)) return notify('Selecione uma pessoa disponível para esta filial.');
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
    record(t, 'Chamado aberto', 'Solicitação criada na demonstração.');
    tickets.unshift(t);
    location.hash = `/tickets/${t.id}`;
    notify(`Chamado #${number} criado na demonstração.`);
  } else if (form.id === 'comment-form') {
    const t = visibleTickets().find((item) => item.id === form.dataset.id);
    if (!t || terminal(t)) return;
    const isInternal = support() && data.has('isInternal');
    t.comments.push({
      content: data.get('content').trim(),
      isInternal,
      authorId: currentId(),
      date: 'Agora · demonstração',
    });
    if (
      t.requesterId === currentId() &&
      !isInternal &&
      t.status === 'pending' &&
      t.pendingReason === 'awaiting_requester'
    ) {
      settlePause(t);
      transition(t, 'in_progress', 'Atendimento retomado', 'O solicitante respondeu à equipe.');
    }
    record(
      t,
      isInternal ? 'Nota interna publicada' : 'Mensagem publicada',
      data.get('content').trim(),
      isInternal,
    );
    render();
    notify('Mensagem publicada na demonstração.');
  } else if (form.id === 'auth-form') {
    const mode = form.dataset.mode;
    form.reset();
    if (mode === 'login') {
      location.hash = '/overview';
      notify('Você entrou na demonstração. Nenhuma sessão real foi criada.');
    } else if (mode === 'forgot')
      notify(
        'Se existir uma conta para esse e-mail, as instruções serão enviadas. Demonstração: nenhum e-mail foi enviado.',
      );
    else {
      location.hash = '/login';
      notify('Redefinição simulada. Entre na demonstração para continuar.');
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
