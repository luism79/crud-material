import { v4 as uuid } from "uuid";
import { IClienteData } from "./interfaces/icliente-data";
import { SysUtils } from "../helpers/sys-utils";

export class Cliente implements IClienteData {
  id?: string;
  nome: string = '';
  email: string = '';
  cpf: string = '';
  dataNascimento?: Date | null;
  dataInclusao?: Date | null;
  dataAlteracao?: Date | null;
  uf?: string = '';
  municipio?: string = '';
  isDeleting: boolean = false;

  constructor(data?: Partial<IClienteData>) {
    Object.assign(this, data);
  }
  
  // métodos estáticos
  static fromJSON(data: IClienteData): Cliente {
    return new Cliente({
      ...data, 
      dataNascimento: data.dataNascimento ? new Date(data.dataNascimento) : null,
      dataInclusao: data.dataInclusao ? new Date(data.dataInclusao) : null,
      dataAlteracao: data.dataAlteracao ? new Date(data.dataAlteracao) : null,
    });
  }

  static new(data?: Partial<IClienteData> &
    { dataNascimentoAsString?: string }
  ): Cliente {
    const cliente = new Cliente(data);

    cliente.id = uuid();
    cliente.dataInclusao = new Date();

    if (data?.dataNascimento instanceof Date)
      cliente.dataNascimento = data?.dataNascimento ?? null;
    else cliente.dataNascimentoAsString = data?.dataNascimentoAsString ? data.dataNascimentoAsString : undefined;

    return cliente;
  }

  // getter/setter
  get dataNascimentoAsString(): string | undefined {
    if (!this.dataNascimento)
      return undefined;

    return SysUtils.formatDateTime(this.dataNascimento, 'yyyy-MM-dd');
  }

  set dataNascimentoAsString(value: string | undefined) {
    this.dataNascimento = SysUtils.strToDate(value ?? null);
  }
  // métodos públicos
  toJSON(): Omit<IClienteData, 'keys'> {
    const { isDeleting, ... rest } = this;
    return rest;
  }


  // métodos privados

}
