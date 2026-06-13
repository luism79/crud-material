import { Injectable } from "@angular/core";
import { ClienteRepository } from "../repositories/cliente-repository";
import { Cliente } from "../models/cliente";

/**
 * Responsável por popular o repositório com dados iniciais de desenvolvimento.
 * Deve ser chamado apenas quando o storage estiver vazio.
 * Separado do ClienteRepository para não poluir o repositório com concern de mock.
 */
@Injectable({
  providedIn: 'root'
})

export class ClienteSeedService {
  
  constructor(private repository: ClienteRepository){}

  seedIfEmpty() {
    if (this.repository.allList().length > 0)
      return;

    this.seed();
  }

  private seed() {
    const clientesMock = [
      {
        nome: 'Carlos Silva',
        email: 'carlos.silva@email.com',
        cpf: '12345678901',
        dataNascimento: new Date(1985, 4, 12)
      },
      {
        nome: 'Mariana Souza',
        email: 'mariana.souza@email.com',
        cpf: '23456789012',
        dataNascimento: new Date(1992, 7, 25)
      },
      {
        nome: 'João Pereira',
        email: 'joao.pereira@email.com',
        cpf: '34567890123',
        dataNascimento: new Date(1988, 1, 3)
      },
      {
        nome: 'Ana Oliveira',
        email: 'ana.oliveira@email.com',
        cpf: '45678901234',
        dataNascimento: new Date(1995, 10, 18)
      },
      {
        nome: 'Fernanda Lima',
        email: 'fernanda.lima@email.com',
        cpf: '56789012345',
        dataNascimento: new Date(1990, 6, 9)
      },
      {
        nome: 'Ricardo Santos',
        email: 'ricardo.santos@email.com',
        cpf: '67890123456',
        dataNascimento: new Date(1983, 11, 27)
      },
      {
        nome: 'Lucas Almeida',
        email: 'lucas.almeida@email.com',
        cpf: '78901234567',
        dataNascimento: new Date(1998, 2, 14)
      },
      {
        nome: 'Juliana Costa',
        email: 'juliana.costa@email.com',
        cpf: '89012345678',
        dataNascimento: new Date(1991, 8, 30)
      },
      {
        nome: 'Carlos Mendes',
        email: 'carlos.mendes@email.com',
        cpf: '90123456789',
        dataNascimento: new Date(1987, 0, 21)
      },
      {
        nome: 'Carlos Henrique',
        email: 'carlos.henrique@email.com',
        cpf: '01234567890',
        dataNascimento: new Date(1994, 5, 5)
      }
    ];

    clientesMock.forEach(item => {
      this.repository.add(Cliente.new(item));
    });
  }
}
