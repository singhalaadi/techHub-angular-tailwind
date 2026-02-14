import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService, Product } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { PaginationService } from '../../services/pagination.service';
import { NotificationService } from '../../services/notification.service';
import { TranslationService } from '../../services/translation.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './products.html'
})
export class ProductsComponent implements OnInit {
  isLoading = signal(true);
  products = signal<Product[]>([]);
  displayedProducts = signal<Product[]>([]);
  paginatedProducts = computed(() => 
    this.pagination.getPaginatedItems(this.displayedProducts())
  );
  categories: string[] = [];
  selectedCategory = '';
  maxPrice = 2000;

  constructor(
    private productService: ProductService,
    private cart: CartService,
    public pagination: PaginationService,
    private route: ActivatedRoute,
    private notification: NotificationService,
    public translation: TranslationService
  ) {}

  ngOnInit() {
    this.loadProducts();
    this.categories = this.productService.getCategories();
    this.route.queryParams.subscribe(params => {
      if (params['search']) {
        this.productService.searchProducts(params['search']).subscribe(data => {
          this.products.set(data);
          this.displayedProducts.set(data);
          this.pagination.setTotalItems(data.length);
          this.isLoading.set(false);
        });
      }
    });
  }

  loadProducts() {
    this.isLoading.set(true);
    this.productService.getProducts().subscribe(data => {
      this.products.set(data);
      this.displayedProducts.set(data);
      this.pagination.setTotalItems(data.length);
      this.isLoading.set(false);
    });
  }

  filterByCategory() {
    if (this.selectedCategory) {
      this.productService.getProductsByCategory(this.selectedCategory).subscribe(data => {
        this.displayedProducts.set(data);
        this.pagination.reset();
        this.pagination.setTotalItems(data.length);
      });
    } else {
      this.displayedProducts.set(this.products());
      this.pagination.reset();
      this.pagination.setTotalItems(this.products().length);
    }
  }

  filterByPrice() {
    const filtered = this.products().filter(p => p.price <= this.maxPrice);
    this.displayedProducts.set(filtered);
    this.pagination.reset();
    this.pagination.setTotalItems(filtered.length);
  }

  resetFilters() {
    this.selectedCategory = '';
    this.maxPrice = 2000;
    this.displayedProducts.set(this.products());
    this.pagination.reset();
    this.pagination.setTotalItems(this.products().length);
  }

  addToCart(product: Product) {
    this.cart.addItem(product.id, product.name, product.price, product.image);
    this.notification.success(
      `${product.name} added to cart!`,
      {
        label: 'Go to Cart',
        callback: () => window.location.href = '/cart'
      }
    );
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
