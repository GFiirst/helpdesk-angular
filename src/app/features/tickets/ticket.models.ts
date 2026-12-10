export type TicketStatus = 'open' | 'in_progress' | 'pending' | 'resolved' | 'closed' | 'cancelled';
export type TicketPriority = 'low' | 'medium' | 'high' | 'critical';

export interface TicketCreatePayload {
  title: string;
  description: string;
  branchId: string;
}

export interface TicketSummary {
  id: string;
  number: string;
  title: string;
  description: string;
  branchId: string;
  assignedToId: string | null;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt: string;
  slaDueAt: string | null;
  isOverdue: boolean;
  isSlaPaused: boolean;
}

export interface TicketQuery {
  page: number;
  pageSize: number;
  search?: string;
  status?: TicketStatus;
  priority?: TicketPriority;
  branchId?: string;
  unassigned?: boolean;
  isOverdue?: boolean;
}

export interface PagedResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export interface TicketBranch {
  id: string;
  name: string;
}

export const TICKET_STATUSES: { value: TicketStatus; label: string; classes: string }[] = [
  { value: 'open', label: 'Open', classes: 'bg-blue-soft text-primary-hover' },
  { value: 'in_progress', label: 'In progress', classes: 'bg-[#e0f2fe] text-[#075985]' },
  { value: 'pending', label: 'On hold', classes: 'bg-warning-soft text-warning' },
  { value: 'resolved', label: 'Resolved', classes: 'bg-success-soft text-success' },
  { value: 'closed', label: 'Closed', classes: 'bg-success-soft text-success' },
  { value: 'cancelled', label: 'Cancelled', classes: 'bg-[#edf1f6] text-[#475569]' },
];

export const TICKET_PRIORITIES: { value: TicketPriority; label: string; classes: string }[] = [
  { value: 'low', label: 'Low', classes: 'text-foreground' },
  { value: 'medium', label: 'Medium', classes: 'text-foreground' },
  { value: 'high', label: 'High', classes: 'font-semibold text-danger' },
  { value: 'critical', label: 'Critical', classes: 'font-semibold text-danger' },
];
