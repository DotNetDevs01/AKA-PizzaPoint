import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_BASE_URL } from './api.constants';
import { Category, Product } from '../models/catalog.models';

@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly http = inject(HttpClient);

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${API_BASE_URL}/catalog/categories`);
  }

  getBrands(): Observable<string[]> {
    return this.http.get<string[]>(`${API_BASE_URL}/catalog/brands`);
  }

  getProducts(filters: { categoryId?: number; brand?: string; search?: string }): Observable<Product[]> {
    let params = new HttpParams();

    if (filters.categoryId) {
      params = params.set('categoryId', filters.categoryId);
    }

    if (filters.brand) {
      params = params.set('brand', filters.brand);
    }

    if (filters.search) {
      params = params.set('search', filters.search);
    }

    return this.http.get<Product[]>(`${API_BASE_URL}/catalog/products`, { params });
  }
}
