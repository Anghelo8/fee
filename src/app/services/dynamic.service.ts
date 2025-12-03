// src/app/services/dynamic.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DynamicService {
  private baseUrl = 'http://localhost:8085/api';

  constructor(private http: HttpClient) {}

  getAll(entity: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/${entity}`);
  }

  create(entity: string, data: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/${entity}`, data);
  }

  update(entity: string, id: number, data: any): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/${entity}/${id}`, data);
  }

  delete(entity: string, id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${entity}/${id}`);
  }

  restore(entity: string, id: number): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/${entity}/${id}/restaurar`, {});
  }
}
