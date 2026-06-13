import { Component, inject, Injectable } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { 
  MatSnackBar,
  MatSnackBarAction,
  MatSnackBarActions,
  MatSnackBarLabel,
  MatSnackBarRef
} from '@angular/material/snack-bar';
import { MatButtonModule } from "@angular/material/button";

@Component({
  template: `
    <span matSnackBarLabel>{{ snackBarRef.containerInstance.snackBarConfig.data.message }}</span>
    <span matSnackBarActions>
      <button mat-icon-button matSnackBarAction (click)="snackBarRef.dismissWithAction()">
        <mat-icon>close</mat-icon>
      </button>
    </span>
  `,
  styles: [`
    :host {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
    }
    button {
      margin-left: 8px;
      color: inherit;
    }
  `],
  imports: [
    MatIconModule,
    MatSnackBarLabel,
    MatSnackBarAction,
    MatSnackBarActions,
    MatButtonModule
]
})

export class AppSnackBar {
  snackBarRef = inject(MatSnackBarRef);
}

@Injectable({
  providedIn: 'root',
})
export class SnackBarService {
  private readonly snackBar = inject(MatSnackBar);
  private readonly DURATION_IN_SECONDS = 3;

  open(message: string, duration?: number) {
    this.snackBar.openFromComponent(AppSnackBar, {
      duration: (duration ?? this.DURATION_IN_SECONDS) * 1000,
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
      data: { message }
    });
  }
}
