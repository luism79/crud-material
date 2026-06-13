import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export abstract class BaseBrasilApiService {
  protected readonly _baseURL: string = 'https://brasilapi.com.br/api';

  constructor(protected http: HttpClient){}

  protected get<T>(path: string): Observable<T>{
    return this.http.get<T>(`${this._baseURL}${path}`);
  }
}
