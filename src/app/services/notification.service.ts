import { Injectable, signal } from '@angular/core';

export interface Toast {
  id: string;
  message: string;
  description?: string;
  type: 'success' | 'error' | 'info' | 'warning';
  action?: {
    label: string;
    callback: () => void;
  };
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  notifications = signal<Toast[]>([]);

  show(message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info', action?: { label: string; callback: () => void }, description?: string) {
    const id = Math.random().toString(36).substr(2, 9);
    this.notifications.set([
      ...this.notifications(),
      { id, message, description, type, action }
    ]);

    setTimeout(() => {
      this.notifications.set(
        this.notifications().filter(n => n.id !== id)
      );
    }, 4000);
  }

  success(message: string, action?: { label: string; callback: () => void }, description?: string) {
    this.show(message, 'success', action, description);
  }

  error(message: string, action?: { label: string; callback: () => void }, description?: string) {
    this.show(message, 'error', action, description);
  }

  info(message: string, action?: { label: string; callback: () => void }, description?: string) {
    this.show(message, 'info', action, description);
  }

  warning(message: string, action?: { label: string; callback: () => void }, description?: string) {
    this.show(message, 'warning', action, description);
  }

  remove(id: string) {
    this.notifications.set(
      this.notifications().filter(n => n.id !== id)
    );
  }
}
