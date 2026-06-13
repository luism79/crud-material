import { Injectable } from '@angular/core';
import { ClienteRepository } from '../repositories/cliente-repository';
import { IClienteData } from '../models/interfaces/icliente-data';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {

  constructor(private repository: ClienteRepository) {}

  add(cliente: IClienteData) {
    this.repository.add(cliente);
  }

  allList(): IClienteData[] {
    return this.repository.allList();
  }

  findById(id: string): IClienteData | undefined {
    return this.repository.findById(id);
  }

  findByName(name: string): IClienteData[] {
    return this.repository.findByName(name);
  }

  remove(id: string) {
    this.repository.remove(id);
  }

  update(cliente: IClienteData) {
    this.repository.update(cliente);
  }
}
