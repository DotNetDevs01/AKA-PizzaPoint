import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_BASE_URL } from './api.constants';
import { ServiceResult } from '../models/api.models';
import { Cart } from '../models/cart.models';
import { Order } from '../models/order.models';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly http = inject(HttpClient);

  getCart(): Observable<Cart> {
    return this.http.get<Cart>(`${API_BASE_URL}/cart`);
  }

  addItem(productId: number, quantity: number): Observable<Cart> {
    return this.http
      .post<ServiceResult<Cart>>(`${API_BASE_URL}/cart/items`, { productId, quantity })
      .pipe(map((response) => response.data));
  }

  updateItem(itemId: number, quantity: number): Observable<Cart> {
    return this.http
      .put<ServiceResult<Cart>>(`${API_BASE_URL}/cart/items/${itemId}`, { quantity })
      .pipe(map((response) => response.data));
  }

  removeItem(itemId: number): Observable<Cart> {
    return this.http
      .delete<ServiceResult<Cart>>(`${API_BASE_URL}/cart/items/${itemId}`)
      .pipe(map((response) => response.data));
  }

  checkout(): Observable<Order> {
    return this.http
      .post<ServiceResult<Order>>(`${API_BASE_URL}/cart/checkout`, {})
      .pipe(map((response) => response.data));
  }
}
