import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseBrasilApiService } from './base-api-service';
import { IEstado } from '../../models/interfaces/iestado';

@Injectable({
  providedIn: 'root',
})
export class BrasilApiEstadoService extends BaseBrasilApiService {
  private readonly _urlUF: string = '/ibge/uf/v1';
  
  allList(): Observable<IEstado[]> {
    return this.get<IEstado[]>(this._urlUF);
  }
}
