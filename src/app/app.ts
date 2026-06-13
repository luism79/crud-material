import { Component, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterOutlet, RouterLink } from '@angular/router';
import { ClienteSeedService } from './services/cliente-seed-service';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink,
    MatButtonModule,
    MatToolbarModule,
    MatIconModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  

  constructor(private seed: ClienteSeedService,
    private matIconReg: MatIconRegistry
  ){
    matIconReg.setDefaultFontSetClass('material-symbols-outlined');
  }

  ngOnInit(): void {
    this.seed.seedIfEmpty();
  }

  protected readonly title = signal('crud-material');
}
