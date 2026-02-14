import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast.html',
  styles: [`
    @keyframes slideIn {
      from {
        transform: translateY(100%);
        opacity: 0;
      }
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }
    
    :host {
      --slide-in-from-bottom: slideIn;
    }
  `]
})
export class ToastComponent {
  constructor(public notification: NotificationService) {}

  handleAction(toast: any) {
    if (toast.action?.callback) {
      toast.action.callback();
    }
    this.notification.remove(toast.id);
  }
}
