import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ItemFilters, PageResponse, WishItem, WishItemRequest } from '../models/wish-item.model';

@Injectable({
  providedIn: 'root'
})
export class WishItemService {
  private http = inject(HttpClient);
  private readonly API_URL = 'http://localhost:8080/api/v1/items';

  public getItems(filters: ItemFilters = {}): Observable<PageResponse<WishItem>> {
    let params = new HttpParams();

    if (filters.search && filters.search.trim()) {
      params = params.set('search', filters.search.trim());
    }
    if (filters.priority) {
      params = params.set('priority', filters.priority);
    }
    if (filters.status) {
      params = params.set('status', filters.status);
    }
    if (filters.page !== undefined) {
      params = params.set('page', filters.page.toString());
    }
    if (filters.size !== undefined) {
      params = params.set('size', filters.size.toString());
    }
    if (filters.sort) {
      params = params.set('sort', filters.sort);
    }

    return this.http.get<PageResponse<WishItem>>(this.API_URL, { params });
  }

  public getItemById(id: string): Observable<WishItem> {
    return this.http.get<WishItem>(`${this.API_URL}/${id}`);
  }

  public createItem(data: WishItemRequest): Observable<WishItem> {
    return this.http.post<WishItem>(this.API_URL, data);
  }

  public updateItem(id: string, data: WishItemRequest): Observable<WishItem> {
    return this.http.put<WishItem>(`${this.API_URL}/${id}`, data);
  }

  public deleteItem(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
}

