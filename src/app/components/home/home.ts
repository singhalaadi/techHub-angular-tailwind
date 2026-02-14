import { Component, signal, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html'
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('statsSection') statsSection!: ElementRef;
  customersCount = signal(0);
  productsCount = signal(0);
  brandsCount = signal(0);
  ratingCount = signal(0);
  private targets = {
    customers: 50000,
    products: 10000,
    brands: 100,
    rating: 4.8
  };

  private observer!: IntersectionObserver;
  private hasAnimated = false;

  constructor(public translation: TranslationService) {}

  ngOnInit() {
    this.setupIntersectionObserver();
  }

  ngAfterViewInit() {
    if (this.statsSection) {
      this.observer.observe(this.statsSection.nativeElement);
    }
  }

  private setupIntersectionObserver() {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !this.hasAnimated) {
          this.hasAnimated = true;
          this.animateCounters();
        }
      });
    }, {
      threshold: 0.3
    });
  }

  private animateCounters() {
    this.animateValue(this.customersCount, 0, this.targets.customers, 1500);
    this.animateValue(this.productsCount, 0, this.targets.products, 1500);
    this.animateValue(this.brandsCount, 0, this.targets.brands, 1500);
    this.animateRating(this.ratingCount, 0, this.targets.rating, 1500);
  }

  private animateValue(signal: any, start: number, end: number, duration: number) {
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = Math.floor(start + (end - start) * progress);
      signal.set(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    animate();
  }

  private animateRating(signal: any, start: number, end: number, duration: number) {
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = start + (end - start) * progress;
      signal.set(Math.round(current * 10) / 10);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    animate();
  }

  ngOnDestroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}