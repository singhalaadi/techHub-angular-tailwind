import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './header.html',
  styles: [`
    :host {
      --transition: all 0.3s ease;
    }
  `]
})
export class HeaderComponent {
  searchQuery = '';
  currentRoute = '';

  constructor(
    public cart: CartService,
    public auth: AuthService,
    public translationService: TranslationService,
    private router: Router
  ) {
    this.router.events.subscribe(() => {
      this.currentRoute = this.router.url.split('?')[0];
    });
  }

  get translation() {
    return this.translationService;
  }

  get currentLanguage() {
    return this.translationService.currentLanguage();
  }

  isActive(route: string): boolean {
    return this.currentRoute === route || (route === '/' && this.currentRoute === '');
  }

  search() {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/products'], { queryParams: { search: this.searchQuery } });
    }
  }

  changeLanguage(event: any) {
    const lang = event.target.value as 'en' | 'hi';
    this.translationService.setLanguage(lang);
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
