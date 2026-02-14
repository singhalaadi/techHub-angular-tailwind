import { Injectable, signal } from '@angular/core';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  items = signal<CartItem[]>([]);
  cartCount = signal(0);

  constructor() {
    const saved = localStorage.getItem('cart');
    if (saved) {
      this.items.set(JSON.parse(saved));
      this.updateCount();
    }
  }

  addItem(id: number, name: string, price: number, image: string, quantity: number = 1) {
    const existing = this.items().find(item => item.id === id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.items.set([...this.items(), { id, name, price, quantity, image }]);
    }
    this.saveCart();
  }

  removeItem(id: number) {
    this.items.set(this.items().filter(item => item.id !== id));
    this.saveCart();
  }

  updateQuantity(id: number, quantity: number) {
    const item = this.items().find(item => item.id === id);
    if (item) item.quantity = quantity > 0 ? quantity : 1;
    this.saveCart();
  }

  getTotal(): number {
    return this.items().reduce((total, item) => total + item.price * item.quantity, 0);
  }

  clearCart() {
    this.items.set([]);
    this.saveCart();
  }

  private saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.items()));
    this.updateCount();
  }

  private updateCount() {
    this.cartCount.set(this.items().reduce((sum, item) => sum + item.quantity, 0));
  }
}
