import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_BASE_URL } from './api.constants';
import { ServiceResult } from '../models/api.models';
import { Category, Product } from '../models/catalog.models';
import { Order } from '../models/order.models';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private readonly http = inject(HttpClient);

  getAllOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(`${API_BASE_URL}/admin/orders`);
  }

  updateOrderStatus(orderId: number, status: string): Observable<Order> {
    return this.http
      .put<ServiceResult<Order>>(`${API_BASE_URL}/admin/orders/${orderId}/status`, { status })
      .pipe(map((response) => response.data));
  }

  createCategory(name: string): Observable<Category> {
    return this.http
      .post<ServiceResult<Category>>(`${API_BASE_URL}/admin/categories`, { name })
      .pipe(map((response) => response.data));
  }

  updateCategory(id: number, name: string): Observable<Category> {
    return this.http
      .put<ServiceResult<Category>>(`${API_BASE_URL}/admin/categories/${id}`, { name })
      .pipe(map((response) => response.data));
  }

  deleteCategory(id: number): Observable<void> {
    return this.http.delete(`${API_BASE_URL}/admin/categories/${id}`).pipe(map(() => void 0));
  }

  createProduct(request: {
    name: string;
    description?: string;
    price: number;
    categoryId?: number;
    brand?: string;
    isAvailable: boolean;
    initialQuantity: number;
  }): Observable<Product> {
    return this.http
      .post<ServiceResult<Product>>(`${API_BASE_URL}/admin/products`, request)
      .pipe(map((response) => response.data));
  }

  updateInventory(productId: number, quantity: number): Observable<Product> {
    return this.http
      .put<ServiceResult<Product>>(`${API_BASE_URL}/admin/inventory/${productId}`, { quantity })
      .pipe(map((response) => response.data));
  }
}
