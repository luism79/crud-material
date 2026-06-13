import {
  Component,
  ViewChild,
  OnInit,
  inject
} from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  FormGroupDirective,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { FlexLayoutModule } from '@angular/flex-layout';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Cliente } from '../models/cliente';
import { IClienteForm } from '../models/interfaces/icliente-form-types';
import { MatIconModule } from "@angular/material/icon";
import { MatButtonModule } from "@angular/material/button";
import { ClienteService } from '../services/cliente-service';
import { IClienteData } from '../models/interfaces/icliente-data';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';
import { SnackBarService } from '../services/snackbar/snackbar-service';
import { ErrorStateMatcher } from '@angular/material/core';
import { getErrorMessage } from '../shared/validators/error-messages';
import { IEstado } from '../models/interfaces/iestado';
import { BrasilApiEstadoService } from '../services/api/brasil-api-estado-service';
import { MatSelectModule } from '@angular/material/select';
import { BrasilApiMunicipioService } from '../services/api/brasil-api-municipio-service';
import { IMunicipio } from '../models/interfaces/imunicipio';
import { MatAutocompleteModule, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { map, Observable, startWith, switchMap, tap } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { CustomValidatorOptions } from '../shared/validators/custom-validator';

export class CustomErrorStateMatcher implements ErrorStateMatcher {
  private parentForm!: Cadastro;

  setParentForm(form: Cadastro) {
    this.parentForm = form;
  }

  isErrorState(control: AbstractControl | null): boolean {
    const isSubmitted = this.parentForm && this.parentForm.isSubmitted;
    
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}

@Component({
  selector: 'app-cadastro',
  imports: [
    MatCardModule,
    FlexLayoutModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatSelectModule,
    MatAutocompleteModule,
    NgxMaskDirective,
    AsyncPipe
],
  providers: [provideNgxMask()],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.scss',
})

export class Cadastro implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  private readonly service = inject(ClienteService);
  private readonly estadosService = inject(BrasilApiEstadoService);
  private readonly municipioService = inject(BrasilApiMunicipioService);
  private readonly snackBarService = inject(SnackBarService);

  private estados!: IEstado[];
  private municipios!: IMunicipio[];

  //@ViewChildren('input') listInputs!: QueryList<ElementRef<HTMLInputElement>>;
  // Captura a diretiva do formulário vinda do HTML
  @ViewChild(FormGroupDirective) formDirective!: FormGroupDirective;

  isSubmitted: boolean = false;
  form!: FormGroup<IClienteForm>;
  esMatcher = new CustomErrorStateMatcher();

  filteredEstados!: Observable<IEstado[]>;
  filteredMunicipios!: Observable<IMunicipio[]>;

  constructor(){}

  // getter // setter
  get isEditing(): boolean {
    return !!this.form.controls.id?.value;
  }

  // métodos públicos
  clear() {
    this.isSubmitted = false;
  
    this.formDirective.resetForm();
  }

  displayFn(item: IEstado | IMunicipio | null): string {
    return item ? item.nome : '';
  }

  errorMessage(field: keyof IClienteForm): string {    
    const control = this.form.controls[field];
    return getErrorMessage(control, this.isSubmitted);
  }

  ngOnInit() {
    this.form = this.buildForm();
    this.esMatcher.setParentForm(this);
    
    this.loadUFs().pipe(
      switchMap(() => this.route.queryParamMap),
    )
    .subscribe(params => {
      this.form.reset();
      const id = params.get('id');

      if (id)
        this.loadCliente(id);
    });
  };

  onUFOptionSelected(event: MatAutocompleteSelectedEvent) {
    const objUF = event.option.value;
    if (objUF)
      this.loadMunicipios((objUF as IEstado).sigla ?? '').subscribe();
  }

  post() {
    this.isSubmitted = true;
    //console.log('post', this.form.value, this.form.controls.dataNascimentoAsString.value);
    if (this.form.invalid)
      return;

    this.isEditing ? this.update() : this.add();
    
    this.clear();
  }

  // métodos privados
  private add() {
    this.service.add(this.buildCliente());
    this.openSnackBar('Cliente adicionado com sucesso!');
  }

  private buildForm(): FormGroup<IClienteForm> {
    return this.fb.group<IClienteForm>({
      id: this.fb.control(''),
      nome: this.fb.control(
        '',
        [
          Validators.required,
          Validators.maxLength(150)
        ]
      ),
      email: this.fb.control(
        '',
        [
          Validators.required,
          Validators.email
        ]
      ),
      cpf: this.fb.control(
        '',
        [
          Validators.required,
          Validators.pattern('^\\d{11}$')
        ]
      ),
      dataInclusao: this.fb.control<Date|null>(new Date()),
      dataNascimentoAsString: this.fb.control<string|null>(
        null,
        [
          Validators.required
        ]
      ),
      uf: this.fb.control<IEstado | null>(
        null,
        [
          Validators.required,
          CustomValidatorOptions('Selecione um estado válido')
        ]
      ),
      municipio: this.fb.control<IMunicipio | null>(
        null,
        [
          Validators.required,
          CustomValidatorOptions('Selecione um município válido')
        ]
      ),
    });
  }

  private buildCliente(): IClienteData {
    const ctrls = this.form.controls;
    const base = {
      nome: ctrls.nome.value ?? undefined,
      email: ctrls.email.value ?? undefined,
      cpf: ctrls.cpf.value ?? undefined,
      dataNascimentoAsString: ctrls.dataNascimentoAsString?.value ?? undefined,
      uf: this.ufAsText(ctrls.uf),
      municipio: this.municipioAsText(ctrls.municipio)
    };
    
    return this.isEditing
      ? new Cliente({
          ...base,
          id: ctrls.id.value ?? undefined,
          dataInclusao: ctrls.dataInclusao.value ?? undefined
        })
      : Cliente.new(base);
  }

  private filterList<T extends{nome: string}>(value: string, list: T[]): T[] {
    const result = value.toLowerCase();
    return list.filter(o => o.nome.toLowerCase()
      .includes(result)
    );
  }

  private initFilterEstados() {
    this.filteredEstados = this.form.controls
      .uf.valueChanges
      .pipe(
        startWith(''),
        map(v => {
          const value = typeof v === 'string'
            ? (v ?? '')
            : ((v as unknown as IEstado)?.nome ?? '');
          return value ? this.filterList(value, this.estados) : this.estados.slice();
        })
      );
  }

  private initFilterMunicipios() {
    this.filteredMunicipios = this.form.controls
      .municipio.valueChanges
      .pipe(
        startWith(''),
        map(v => {
          const value = typeof v === 'string'
            ? (v ?? '')
            : ((v as unknown as IMunicipio)?.nome ?? '');
          return value ? this.filterList(value, this.municipios) : this.municipios.slice();
        })
      );
  }

  private loadCliente(id: string) {
    const data = this.service.findById(id);

     if (!data)
      return;

    const cliente = Cliente.fromJSON(data);

    if (!cliente.uf) {
      this.loadDataForm(cliente);
      return;
    }
    
    this.loadMunicipios(cliente.uf)
    .subscribe(() => this.loadDataForm(cliente));
  }

  private loadDataForm(cliente: IClienteData) {
    this.form.patchValue({
      ...cliente,
      dataNascimentoAsString: cliente.dataNascimentoAsString ?? null,
      uf: this.ufAsObject(cliente.uf) ?? null,
      municipio: this.municipioAsObject(cliente.municipio) ?? null,
    });
  }

  private loadMunicipios(uf: string): Observable<IMunicipio[]> {
    return this.municipioService.allList(uf)
      .pipe(
        map(m => m.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))),
        tap(m => {
          this.municipios = m;
          this.initFilterMunicipios();
        })
      );
  }

  private loadUFs(): Observable<IEstado[]> {
    return this.estadosService
      .allList().pipe(
        map(e => e.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))),
        tap(e => {
          this.estados = e;
          this.initFilterEstados();
        })
      );
  }

  private municipioAsObject(value: string | undefined): IMunicipio | undefined {
    if (!this.municipios)
      return undefined;

    const result = this.municipios.find(m => m.codigo_ibge === value);
    return result ?? undefined;
  }

  private municipioAsText(control: FormControl): string | undefined {
    const municipio = control.value;

    return typeof municipio === 'object' ? municipio?.codigo_ibge : undefined;
  }

  private openSnackBar(msg: string) {
    this.snackBarService.open(msg);
  }

  private ufAsObject(value: string | undefined): IEstado | undefined {
    if (!this.estados)
      return undefined;
    
    const result = this.estados.find(e => e.sigla === value);
    return result ?? undefined;
  }

  private ufAsText(control: FormControl): string | undefined {
    const uf = control.value;

    return typeof uf === 'object' ? uf?.sigla : undefined;
  }

  private update() {
    this.service.update(this.buildCliente());
    this.openSnackBar('Cliente atualizado com sucesso!');
    this.router.navigate(
      ['/consulta']
    );
  }
}
