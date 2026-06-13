import { Routes } from '@angular/router';
import { Cadastro } from './cadastro/cadastro';
import { Consulta } from './consulta/consulta';

export const routes: Routes = [
  { path: 'consulta', component: Consulta },
  { path: 'cadastro', component: Cadastro },
];
