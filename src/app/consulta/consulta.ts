import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FlexLayoutModule } from "@angular/flex-layout";
import { MatCardModule } from "@angular/material/card";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ClienteService } from '../services/cliente-service';
import { IClienteData } from '../models/interfaces/icliente-data';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { SnackBarService } from '../services/snackbar/snackbar-service';

class PesquisaForm {
  edtPesquisa!: FormControl<string>;
}

@Component({
  selector: 'app-consulta',
  imports: [
    FlexLayoutModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatTableModule,
    CommonModule,
    ReactiveFormsModule
],
  templateUrl: './consulta.html',
  styleUrl: './consulta.scss',
})

export class Consulta implements OnInit {
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  private readonly service = inject(ClienteService);
  private readonly snackBarService = inject(SnackBarService);
  
  displayedColumns: string[] = ['nro', 'nome', 'email', 'dataNascimento', 'acoes'];
  listaClientes!: IClienteData[];
  dataSource!: MatTableDataSource<IClienteData>;
  form!: FormGroup<PesquisaForm>;

  constructor(){}

  // getter / setter

  // métodos públicos
  cancel(cliente: IClienteData) {
    const id = cliente.id!;
    this.deletingIds.delete(id);
  }

  confirmDelete(cliente: IClienteData): boolean {
    return this.deletingIds.has(cliente.id!);
  }

  delete(cliente: IClienteData) {
    const id = cliente.id!;

    if (this.deletingIds.has(id))
      this.remove(id);
    else {
      this.deletingIds.clear();
      this.deletingIds.add(id);
    }
  }

  edit(id: string) {
    this.router.navigate(
      ['/cadastro'],
      { queryParams: {"id": id} } 
    );
  }

  ngOnInit() {
    this.form = this.buildForm();
    this.loadData();
    this.dataSource = new MatTableDataSource(this.listaClientes);
  }

  search() {
    this.listaClientes = this
      .service
      .findByName(this.form.controls.edtPesquisa.value);   
      
    this.deletingIds.clear();
  }

  //métodos privados
  private deletingIds = new Set<string>();

  private buildForm(): FormGroup<PesquisaForm> {
      return this.fb.group<PesquisaForm>({
        edtPesquisa: this.fb.nonNullable.control(''),
      });
  }

  private loadData() {
    this.listaClientes = this.service.allList();
  }

  private openSnackBar() {
    this.snackBarService.open('Cliente removido com sucesso!');
  }

  private remove(id: string) {
    this.service.remove(id);
    this.deletingIds.delete(id);
    this.openSnackBar();
    this.search();
  }
}