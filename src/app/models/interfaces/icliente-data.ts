export interface IClienteData {
  id?: string;
  nome: string;
  email: string;
  cpf: string;
  dataNascimento?: Date | null;
  uf?: string;
  municipio?: string;
  dataInclusao?: Date | null;  
  dataAlteracao?: Date | null;
  dataNascimentoAsString?: string;
}


/**
 * Representa apenas os dados que são persistidos no storage.
 * Exclui propriedades computadas e de controle de UI.
 */
export type ClienteStorage = Omit<IClienteData, 'dataNascimentoAsString'> & {
  dataNascimentoAsString?: string | null; // serializado como ISO string no JSON
};