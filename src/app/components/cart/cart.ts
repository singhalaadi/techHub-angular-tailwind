import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { NotificationService } from '../../services/notification.service';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './cart.html'
})
export class CartComponent {
  constructor(
    public cart: CartService,
    private notification: NotificationService,
    public translation: TranslationService
  ) {}

  removeItem(id: number, name: string) {
    this.cart.removeItem(id);
    this.notification.success(
      `${name} removed from cart!`
    );
  }

  onImageError(event: any) {
    const img = event.target as HTMLImageElement;
    img.style.display = 'none';
    img.parentElement!.classList.add('text-4xl');
    const fallback = document.createElement('div');
    fallback.textContent = '📦';
    img.parentElement!.appendChild(fallback);
  }
}
