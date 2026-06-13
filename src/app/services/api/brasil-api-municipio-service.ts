import { Injectable } from '@angular/core';
import { BaseBrasilApiService } from './base-api-service';
import { Observable } from 'rxjs';
import { IMunicipio } from '../../models/interfaces/imunicipio';

@Injectable({
  providedIn: 'root',
})
export class BrasilApiMunicipioService extends BaseBrasilApiService {
  private readonly _urlMun: string = '/ibge/municipios/v1';

  allList(uf: string): Observable<IMunicipio[]> {
    return this.get<IMunicipio[]>(`${this._urlMun}/${uf}`);
  }
}
