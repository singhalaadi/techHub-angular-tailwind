import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService, Product } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { NotificationService } from '../../services/notification.service';
import { TranslationService } from '../../services/translation.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './product-detail.html'
})
export class ProductDetailComponent implements OnInit {
  product = signal<Product | undefined>(undefined);
  relatedProducts = signal<Product[]>([]);
  quantity = 1;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cart: CartService,
    private notification: NotificationService,
    public translation: TranslationService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = Number(params['id']);
      this.productService.getProductById(id).subscribe(product => {
        this.product.set(product);
        if (product) {
          this.productService.getProductsByCategory(product.category).subscribe(products => {
            this.relatedProducts.set(products.filter(p => p.id !== id).slice(0, 4));
          });
        }
      });
    });
  }

  getSpecifications() {
    const specs = this.product()?.specifications || {};
    return Object.entries(specs).map(([key, value]) => ({ key, value }));
  }

  addToCart() {
    if (this.product()) {
      this.cart.addItem(
        this.product()!.id,
        this.product()!.name,
        this.product()!.price,
        this.product()!.image,
        this.quantity
      );
      this.notification.success(
        `Added ${this.quantity} item(s) to cart!`,
        {
          label: 'Go to Cart',
          callback: () => window.location.href = '/cart'
        }
      );
      this.quantity = 1;
    }
  }

  onImageError(event: any) {
    const img = event.target as HTMLImageElement;
    img.style.display = 'none';
    img.parentElement!.classList.add('flex', 'items-center', 'justify-center', 'text-6xl');
    const fallback = document.createElement('div');
    fallback.textContent = '📦';
    img.parentElement!.appendChild(fallback);
  }
}
