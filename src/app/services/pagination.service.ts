import { Injectable, signal, computed } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PaginationService {
  currentPage = signal(1);
  itemsPerPage = signal(8);
  totalItems = signal(0);

  totalPages = computed(() => Math.ceil(this.totalItems() / this.itemsPerPage()));

  getPaginatedItems<T>(items: T[]): T[] {
    const start = (this.currentPage() - 1) * this.itemsPerPage();
    return items.slice(start, start + this.itemsPerPage());
  }

  setTotalItems(total: number) {
    this.totalItems.set(total);
    if (this.currentPage() > this.totalPages() && this.totalPages() > 0) {
      this.currentPage.set(1);
    }
  }

  goToPage(page: number) {
    if (page > 0 && page <= this.totalPages()) {
      this.currentPage.set(page);
    }
  }

  nextPage() {
    this.goToPage(this.currentPage() + 1);
  }

  previousPage() {
    this.goToPage(this.currentPage() - 1);
  }

  reset() {
    this.currentPage.set(1);
  }
}
