import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root',
})
export class AlertService {
  showError(message: string, title: string = 'Unable to complete the action') {
    return Swal.fire({
      icon: 'error',
      title,
      text: message,
      confirmButtonText: 'OK',
    });
  }

  showApiError(error: unknown, title: string = 'Unable to complete the action') {
    let message = 'Unable to complete the request. Please try again.';

    const body: unknown = error instanceof HttpErrorResponse ? error.error : null;

    if (typeof body === 'object' && body !== null && 'message' in body) {
      if (typeof body.message === 'string' && body.message.trim()) {
        message = body.message;
      } else if (Array.isArray(body.message)) {
        const messages = body.message.filter(
          (item: unknown): item is string => typeof item === 'string' && item.trim().length > 0,
        );

        if (messages.length > 0) {
          message = messages.join(' ');
        }
      }
    }

    return this.showError(message, title);
  }
}
