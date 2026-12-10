import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { TicketBranch, TicketSummary } from '../../ticket.models';
import { TicketService } from '../../ticket.service';

@Component({
  selector: 'app-ticket-create',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './ticket-create.html',
})
export class TicketCreate {
  private readonly service = inject(TicketService);
  private readonly destroyRef = inject(DestroyRef);

  readonly branches = signal<TicketBranch[]>([]);
  readonly isLoadingBranches = signal(false);
  readonly branchError = signal(false);
  readonly isSubmitting = signal(false);
  readonly errorMessage = signal('');
  readonly createdTicket = signal<TicketSummary | null>(null);

  readonly form = new FormGroup({
    title: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/\S/), Validators.maxLength(200)] }),
    description: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/\S/), Validators.maxLength(5000)] }),
    branchId: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  constructor() {
    this.loadBranches();
  }

  loadBranches(): void {
    if (this.isLoadingBranches()) return;
    this.isLoadingBranches.set(true);
    this.branchError.set(false);
    this.service.listBranches().pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => this.isLoadingBranches.set(false)),
    ).subscribe({
      next: (branches) => this.branches.set(branches),
      error: () => this.branchError.set(true),
    });
  }

  onSubmit(): void {
    if (this.isSubmitting() || this.createdTicket() || this.isLoadingBranches() || this.branchError()) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.errorMessage.set('');
    this.isSubmitting.set(true);
    const values = this.form.getRawValue();
    this.service.create({ ...values, title: values.title.trim(), description: values.description.trim() }).pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => this.isSubmitting.set(false)),
    ).subscribe({
      next: (ticket) => {
        this.createdTicket.set(ticket);
        this.form.reset();
      },
      error: (error: unknown) => {
        const message: unknown = error instanceof HttpErrorResponse ? error.error?.message : null;
        this.errorMessage.set(typeof message === 'string' ? message : Array.isArray(message)
          ? message.filter((item) => typeof item === 'string').join(' ')
          : 'Unable to create the ticket. Please try again.');
      },
    });
  }
}
