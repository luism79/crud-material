import { Component, OnInit, ViewChild, inject } from '@angular/core';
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
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';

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
    MatPaginatorModule,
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
  
  pageSizeOptions = [5, 10, 20];

  @ViewChild(MatPaginator) paginator!: MatPaginator;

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

  countClientes(): number {
    return this.listaClientes.length;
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

  getIndex(index: number): number {
    const pageIndex = this.paginator?.pageIndex ?? 0;
    const pageSize = this.paginator?.pageSize ?? this.pageSizeOptions[0];
    
    return (pageIndex * pageSize) + index + 1;
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.changeLabelPaginator();
  }

  ngOnInit() {
    this.form = this.buildForm();
    this.loadData();
  }

  onPageChange(event: PageEvent) {
    // this.paginator
  }

  search() {
    const result = this
      .service
      .findByName(this.form.controls.edtPesquisa.value);   
      
    this.dataSource.data = result;
    this.deletingIds.clear();
  }

  //métodos privados
  
  private deletingIds = new Set<string>();

  private buildForm(): FormGroup<PesquisaForm> {
      return this.fb.group<PesquisaForm>({
        edtPesquisa: this.fb.nonNullable.control(''),
      });
  }

  private changeLabelPaginator() {
    if (!this.paginator)
      return;

    const intl = this.paginator._intl;

    intl.itemsPerPageLabel = 'Itens por página';
    intl.firstPageLabel = 'Primeira página';
    intl.lastPageLabel = 'Última página';
    intl.nextPageLabel = 'Próxima página';
    intl.previousPageLabel = 'Página anterior';

    intl.getRangeLabel = (page: number, pageSize: number, length: number) => {
      if (length === 0) return 'Nenhum resultado';
      const start = page * pageSize + 1;
      const end = Math.min((page + 1) * pageSize, length);
      return `${start} - ${end} de ${length}`;
    };
  }

  private loadData() {
    this.listaClientes = this.service.allList(); 
    this.dataSource = new MatTableDataSource(this.listaClientes);
    this.dataSource.paginator = this.paginator;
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