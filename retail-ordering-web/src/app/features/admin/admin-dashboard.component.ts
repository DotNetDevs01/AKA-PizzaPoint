import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../../core/services/admin.service';
import { CatalogService } from '../../core/services/catalog.service';
import { Category, Product } from '../../core/models/catalog.models';
import { Order } from '../../core/models/order.models';
import { DashboardHeaderComponent } from '../../layout/dashboard-header.component';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule, FormsModule, CurrencyPipe, DatePipe, DashboardHeaderComponent],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.scss'
})
export class AdminDashboardComponent implements OnInit {
  private readonly adminService = inject(AdminService);
  private readonly catalogService = inject(CatalogService);

  readonly categories = signal<Category[]>([]);
  readonly products = signal<Product[]>([]);
  readonly orders = signal<Order[]>([]);
  readonly message = signal('');

  readonly pendingCount = computed(() => this.orders().filter((o) => o.status === 'Pending').length);

  newCategoryName = '';
  newProduct = {
    name: '',
    description: '',
    price: 0,
    categoryId: 0,
    brand: '',
    isAvailable: true,
    initialQuantity: 10
  };

  ngOnInit(): void {
    this.refreshAll();
  }

  refreshAll(): void {
    this.catalogService.getCategories().subscribe((data) => this.categories.set(data));
    this.catalogService.getProducts({}).subscribe((data) => this.products.set(data));
    this.adminService.getAllOrders().subscribe((data) => this.orders.set(data));
  }

  addCategory(): void {
    if (!this.newCategoryName.trim()) {
      return;
    }

    this.adminService.createCategory(this.newCategoryName).subscribe({
      next: () => {
        this.newCategoryName = '';
        this.message.set('Category created.');
        this.refreshAll();
      },
      error: (error) => this.message.set(error?.error?.message ?? 'Unable to create category.')
    });
  }

  addProduct(): void {
    if (!this.newProduct.name.trim()) {
      return;
    }

    this.adminService
      .createProduct({
        ...this.newProduct,
        categoryId: this.newProduct.categoryId || undefined
      })
      .subscribe({
        next: () => {
          this.message.set('Product created.');
          this.newProduct = {
            name: '',
            description: '',
            price: 0,
            categoryId: 0,
            brand: '',
            isAvailable: true,
            initialQuantity: 10
          };
          this.refreshAll();
        },
        error: (error) => this.message.set(error?.error?.message ?? 'Unable to create product.')
      });
  }

  updateInventory(productId: number, quantity: number): void {
    this.adminService.updateInventory(productId, quantity).subscribe({
      next: () => {
        this.message.set('Inventory updated.');
        this.refreshAll();
      },
      error: (error) => this.message.set(error?.error?.message ?? 'Unable to update inventory.')
    });
  }

  updateStatus(orderId: number, status: string): void {
    this.adminService.updateOrderStatus(orderId, status).subscribe({
      next: () => {
        this.message.set('Order status updated.');
        this.refreshAll();
      },
      error: (error) => this.message.set(error?.error?.message ?? 'Unable to update order status.')
    });
  }
}
