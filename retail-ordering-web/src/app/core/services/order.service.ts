import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_BASE_URL } from './api.constants';
import { ServiceResult } from '../models/api.models';
import { Order } from '../models/order.models';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly http = inject(HttpClient);

  getMyOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(`${API_BASE_URL}/orders/my`);
  }

  getOrderById(orderId: number): Observable<Order> {
    return this.http
      .get<ServiceResult<Order>>(`${API_BASE_URL}/orders/${orderId}`)
      .pipe(map((response) => response.data));
  }
}
