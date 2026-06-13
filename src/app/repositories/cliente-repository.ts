import { Injectable } from "@angular/core";
import { Cliente } from "../models/cliente";
import { IClienteData } from "../models/interfaces/icliente-data";

@Injectable({
  providedIn: 'root'
})

export class ClienteRepository {
  private readonly CLIENTE_NAO_ENCONTRADO = 'Cliente não foi encontrado.';

  private readonly keyRepo = '_repoCliente';

  private clientes: IClienteData[] = [];

  constructor() {
    this.load();
  }

  // métodos públicos
  add(cliente: IClienteData) {
    this.clientes.push(cliente);
    this.persist();
  }

  allList(): IClienteData[] {
    return this.clientes;
  }

  findById(id: string): IClienteData | undefined {
    return this.clientes.find(c => c.id === id);
  }

  findByCpf(cpf: string): IClienteData | undefined {
    return this.clientes.find(c => c.cpf === cpf);
  }

  findByName(name: string): IClienteData[] {
    let result = this.clientes;
    
    if (name) {
      const nameLower = name.toLowerCase();
      result = this.clientes.filter(
        c => c.nome?.toLowerCase()
          .includes(nameLower));
    }

    return result;
  }

  remove(id: string) {
    if (!this.findById(id))
      throw new Error(this.CLIENTE_NAO_ENCONTRADO);

    this.clientes = this.clientes.filter(
      c => c.id !== id
    );
    this.persist();
  }

  update(cliente: IClienteData) {
    const uptCliente = this.findById(cliente.id!);

    if (!uptCliente)
      throw new Error(this.CLIENTE_NAO_ENCONTRADO);

    cliente.dataAlteracao = new Date();
    Object.assign(uptCliente, cliente);
    this.persist();
  }

  //métodos privados
  private load() {
    this.clientes = this.loadStorage();
  }

  private loadStorage(): Cliente[] {
    try {
      const raw = JSON.parse(localStorage.getItem(this.keyRepo) ?? '[]');

      if (!Array.isArray(raw))
        return [];

      return raw.reduce((list: Cliente[], item: IClienteData) => {
        try {
          list.push(Cliente.fromJSON(item))
        } catch (e) {
          throw new Error(`Cliente corrompido: ${item}.`);
        }
        return list;
      }, []);
    } catch (e) {
      throw new Error('Falha ao carregar dados dos clientes.');
      return [];
    }
  }

  private persist() {
    try {
      localStorage.setItem(this.keyRepo,
        JSON.stringify(this.clientes));
    } catch (e) {
      throw new Error("Falha ao gravar o cliente.");
    }
  }
}
