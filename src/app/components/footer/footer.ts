import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NotificationService } from '../../services/notification.service';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './footer.html'
})
export class FooterComponent {
  newsletter = '';

  constructor(
    private notification: NotificationService,
    public translation: TranslationService
  ) {}

  subscribeNewsletter() {
    if (this.newsletter.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      this.notification.success(
        'Subscribed successfully!',
        undefined,
        'Check your email for exclusive offers'
      );
      this.newsletter = '';
    } else {
      this.notification.error(
        'Invalid email address',
        undefined,
        'Please enter a valid email'
      );
    }
  }
}
