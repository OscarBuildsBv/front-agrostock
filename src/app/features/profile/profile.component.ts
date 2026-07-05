import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { UserService } from '../../core/services/user.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule,
            MatButtonModule, MatSnackBarModule, MatTabsModule],
  template: `
    <div class="page-header"><div class="container"><h1>Mi <span>Perfil</span></h1></div></div>
    <div class="container profile-page">
      <mat-tab-group>
        <mat-tab label="Datos personales">
          <form [formGroup]="profileForm" (ngSubmit)="saveProfile()" class="tab-content">
            <mat-form-field appearance="outline" class="full-width"><mat-label>Nombre</mat-label>
              <input matInput formControlName="name"></mat-form-field>
            <mat-form-field appearance="outline" class="full-width"><mat-label>Apellido</mat-label>
              <input matInput formControlName="lastName"></mat-form-field>
            <mat-form-field appearance="outline" class="full-width"><mat-label>Teléfono</mat-label>
              <input matInput formControlName="phone"></mat-form-field>
            <mat-form-field appearance="outline" class="full-width"><mat-label>Dirección</mat-label>
              <input matInput formControlName="address"></mat-form-field>
            <button type="submit" mat-raised-button class="btn-primary">Guardar cambios</button>
          </form>
        </mat-tab>
        <mat-tab label="Cambiar contraseña">
          <form [formGroup]="passwordForm" (ngSubmit)="changePassword()" class="tab-content">
            <mat-form-field appearance="outline" class="full-width"><mat-label>Contraseña actual</mat-label>
              <input matInput formControlName="currentPassword" type="password"></mat-form-field>
            <mat-form-field appearance="outline" class="full-width"><mat-label>Nueva contraseña</mat-label>
              <input matInput formControlName="newPassword" type="password"></mat-form-field>
            <button type="submit" mat-raised-button class="btn-primary">Actualizar contraseña</button>
          </form>
        </mat-tab>
      </mat-tab-group>
    </div>
  `,
  styles: [`.page-header{background:var(--black);padding:40px 0}h1{color:white;font-size:2rem;font-weight:800}span{color:var(--yellow)}
    .profile-page{padding:32px 0 60px;max-width:600px}
    .tab-content{padding:24px 0;display:flex;flex-direction:column;gap:8px}
    .full-width{width:100%}`]
})
export class ProfileComponent implements OnInit {
  profileForm: FormGroup;
  passwordForm: FormGroup;

  constructor(private fb: FormBuilder, private userSvc: UserService, private snack: MatSnackBar) {
    this.profileForm = this.fb.group({
      name: ['', Validators.required], lastName: [''],
      phone: [''], address: ['']
    });
    this.passwordForm = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit(): void {
    this.userSvc.getMe().subscribe(u => this.profileForm.patchValue(u));
  }

  saveProfile(): void {
    this.userSvc.updateMe(this.profileForm.value).subscribe({
      next: () => this.snack.open('Perfil actualizado', '', { duration: 2000, panelClass: 'snack-success' }),
      error: () => this.snack.open('Error al guardar', 'Cerrar', { duration: 3000, panelClass: 'snack-error' })
    });
  }

  changePassword(): void {
    this.userSvc.changePassword(this.passwordForm.value).subscribe({
      next: () => { this.snack.open('Contraseña actualizada', '', { duration: 2000, panelClass: 'snack-success' }); this.passwordForm.reset(); },
      error: () => this.snack.open('Error al cambiar contraseña', 'Cerrar', { duration: 3000, panelClass: 'snack-error' })
    });
  }
}
