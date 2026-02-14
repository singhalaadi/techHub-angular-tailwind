import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { NotificationService } from '../../services/notification.service';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './checkout.html'
})
export class CheckoutComponent {
  form = {
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    phone: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  };

  constructor(
    public cart: CartService,
    private router: Router,
    private notification: NotificationService,
    public translation: TranslationService
  ) {}

  completeOrder() {
    this.notification.success(
      'Order placed successfully!',
      undefined,
      'Thank you for your purchase. You will receive a confirmation email shortly.'
    );
    this.cart.clearCart();
    setTimeout(() => this.router.navigate(['/']), 2000);
  }
}
