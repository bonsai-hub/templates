import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import type { Observable } from 'rxjs';
import type { __Entite__Dto } from './__entite__.api-model';

@Injectable({ providedIn: 'root' })
export class __Entite__ApiService {
  private readonly http = inject(HttpClient);

  list(): Observable<__Entite__Dto[]> {
    return this.http.get<__Entite__Dto[]>('/api/__entites__');
  }
}
