import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.generated';
import { PagedResponse, TicketBranch, TicketCreatePayload, TicketQuery, TicketSummary } from './ticket.models';

@Injectable({ providedIn: 'root' })
export class TicketService {
  private readonly http = inject(HttpClient);

  list(query: TicketQuery) {
    let params = new HttpParams();
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== '') params = params.set(key, String(value));
    }
    return this.http.get<PagedResponse<TicketSummary>>(`${environment.apiUrl}/tickets`, { params });
  }

  listBranches() {
    return this.http.get<TicketBranch[]>(`${environment.apiUrl}/branches`);
  }

  create(payload: TicketCreatePayload) {
    return this.http.post<TicketSummary>(`${environment.apiUrl}/tickets`, payload);
  }
}
