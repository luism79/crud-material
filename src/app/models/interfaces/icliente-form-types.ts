import { FormControl } from "@angular/forms";
import { IEstado } from "./iestado";
import { IMunicipio } from "./imunicipio";

/**
 * Tipo do FormGroup usado no cadastro de clientes.
 * Inclui dataNascimentoAsString pois é o campo usado no input type="date".
 * Separado do modelo de domínio para não acoplar Angular Forms ao domínio.
 */
export type IClienteForm = {
  id: FormControl<string | null>;
  nome: FormControl<string | null>;
  email: FormControl<string | null>;
  cpf: FormControl<string | null>;
  dataInclusao: FormControl<Date | null>;
  dataNascimentoAsString: FormControl<string | null>;
  uf: FormControl<IEstado | null>;
  municipio: FormControl<IMunicipio | null>;
}
