import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CatalogService } from '../../core/services/catalog.service';
import { CartService } from '../../core/services/cart.service';
import { Category, Product } from '../../core/models/catalog.models';

@Component({
  selector: 'app-catalog',
  imports: [CommonModule, FormsModule, CurrencyPipe],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.scss'
})
export class CatalogComponent implements OnInit {
  private readonly catalogService = inject(CatalogService);
  private readonly cartService = inject(CartService);

  readonly categories = signal<Category[]>([]);
  readonly brands = signal<string[]>([]);
  readonly products = signal<Product[]>([]);
  readonly loading = signal(false);
  readonly message = signal('');

  selectedCategoryId = 0;
  selectedBrand = '';
  searchText = '';

  ngOnInit(): void {
    this.catalogService.getCategories().subscribe((data) => this.categories.set(data));
    this.catalogService.getBrands().subscribe((data) => this.brands.set(data));
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading.set(true);
    this.catalogService
      .getProducts({
        categoryId: this.selectedCategoryId || undefined,
        brand: this.selectedBrand || undefined,
        search: this.searchText || undefined
      })
      .subscribe({
        next: (data) => this.products.set(data),
        complete: () => this.loading.set(false)
      });
  }

  addToCart(productId: number): void {
    this.cartService.addItem(productId, 1).subscribe({
      next: () => this.message.set('Item added to cart.'),
      error: (error) => this.message.set(error?.error?.message ?? 'Could not add item to cart.')
    });
  }
}
