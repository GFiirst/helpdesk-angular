import { NgClass } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { catchError, finalize, of, Subject, switchMap } from 'rxjs';
import { AuthService } from '../../../../core/auth/auth.service';
import { PagedResponse, TicketBranch, TicketPriority, TicketQuery, TicketStatus, TicketSummary, TICKET_PRIORITIES, TICKET_STATUSES } from '../../ticket.models';
import { TicketService } from '../../ticket.service';

const DEFAULT_FILTERS = { search: '', status: '' as TicketStatus | '', priority: '' as TicketPriority | '', branchId: '', unassigned: false, isOverdue: false, pageSize: 20 };

@Component({
  imports: [ReactiveFormsModule, NgClass, RouterLink],
  selector: 'app-ticket-list',
  templateUrl: './ticket-list.html',
})
export class TicketList {
  private readonly ticketService = inject(TicketService);
  private readonly authService = inject(AuthService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly requests = new Subject<TicketQuery>();
  private appliedQuery: TicketQuery = { page: 1, pageSize: 20 };

  readonly statuses = TICKET_STATUSES;
  readonly priorities = TICKET_PRIORITIES;
  readonly isSupport = computed(() => this.authService.hasAnyRole(['agent', 'manager', 'admin']));
  readonly isLoading = signal(false);
  readonly errorMessage = signal('');
  readonly result = signal<PagedResponse<TicketSummary> | null>(null);
  readonly branches = signal<TicketBranch[]>([]);
  readonly branchError = signal(false);
  readonly isLoadingBranches = signal(false);
  readonly firstItem = computed(() => {
    const result = this.result();
    return result?.items.length ? (result.page - 1) * result.pageSize + 1 : 0;
  });
  readonly lastItem = computed(() => {
    const result = this.result();
    return result?.items.length ? this.firstItem() + result.items.length - 1 : 0;
  });

  readonly form = new FormGroup({
    search: new FormControl('', { nonNullable: true, validators: [Validators.maxLength(200)] }),
    status: new FormControl<TicketStatus | ''>('', { nonNullable: true }),
    priority: new FormControl<TicketPriority | ''>('', { nonNullable: true }),
    branchId: new FormControl('', { nonNullable: true }),
    unassigned: new FormControl(false, { nonNullable: true }),
    isOverdue: new FormControl(false, { nonNullable: true }),
    pageSize: new FormControl(20, { nonNullable: true }),
  });

  constructor() {
    this.requests.pipe(
      switchMap((query) => {
        this.isLoading.set(true);
        this.errorMessage.set('');
        this.result.set(null);
        return this.ticketService.list(query).pipe(
          catchError((error: unknown) => {
            this.errorMessage.set(this.apiMessage(error));
            return of(null);
          }),
          finalize(() => this.isLoading.set(false)),
        );
      }),
      takeUntilDestroyed(this.destroyRef),
    ).subscribe((result) => this.result.set(result));

    this.loadBranches();
    this.reload();
  }

  applyFilters(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const values = this.form.getRawValue();
    this.appliedQuery = {
      page: 1,
      pageSize: values.pageSize,
      search: values.search.trim() || undefined,
      status: values.status || undefined,
      priority: values.priority || undefined,
      branchId: values.branchId || undefined,
      unassigned: values.unassigned || undefined,
      isOverdue: values.isOverdue || undefined,
    };
    this.reload();
  }

  clearFilters(): void {
    this.form.reset(DEFAULT_FILTERS);
    this.applyFilters();
  }

  changePage(page: number): void {
    const result = this.result();
    if (this.isLoading() || !result || page < 1 || page > result.totalPages) return;
    this.appliedQuery = { ...this.appliedQuery, page };
    this.reload();
  }

  reload(): void {
    this.requests.next({ ...this.appliedQuery });
  }

  loadBranches(): void {
    if (this.isLoadingBranches()) return;
    this.isLoadingBranches.set(true);
    this.branchError.set(false);
    this.ticketService.listBranches().pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => this.isLoadingBranches.set(false)),
    ).subscribe({
      next: (branches) => this.branches.set(branches),
      error: () => this.branchError.set(true),
    });
  }

  branchName(id: string): string {
    return this.branches().find((branch) => branch.id === id)?.name ?? 'Unavailable';
  }

  statusInfo(status: TicketStatus) {
    return this.statuses.find((item) => item.value === status)!;
  }

  priorityInfo(priority: TicketPriority) {
    return this.priorities.find((item) => item.value === priority)!;
  }

  private apiMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 403) return 'Your account does not have permission to view these tickets.';
      if (error.status === 429) return 'Too many requests. Please wait a moment before trying again.';
      const message: unknown = error.error?.message;
      if (typeof message === 'string' && message.trim()) return message;
    }
    return 'Unable to load tickets. Please try again.';
  }
}
