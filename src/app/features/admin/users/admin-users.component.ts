import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { UserService } from '../../../core/services/user.service';
import { User } from '../../../core/models/user.model';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatChipsModule, MatSnackBarModule],
  template: `
    <div class="admin-page">
      <h1>Gestión de <span>Usuarios</span></h1>
      <div class="table-wrap">
        <table mat-table [dataSource]="users" class="mat-elevation-z2">
          <ng-container matColumnDef="name"><th mat-header-cell *matHeaderCellDef>Nombre</th>
            <td mat-cell *matCellDef="let u">{{ u.name }} {{ u.lastName }}</td></ng-container>
          <ng-container matColumnDef="email"><th mat-header-cell *matHeaderCellDef>Correo</th>
            <td mat-cell *matCellDef="let u">{{ u.email }}</td></ng-container>
          <ng-container matColumnDef="role"><th mat-header-cell *matHeaderCellDef>Rol</th>
            <td mat-cell *matCellDef="let u">
              <span class="role-chip" [ngClass]="u.role === 'ROLE_ADMIN' ? 'role-admin' : 'role-user'">
                {{ u.role === 'ROLE_ADMIN' ? 'ADMIN' : 'USER' }}
              </span>
            </td></ng-container>
          <ng-container matColumnDef="active"><th mat-header-cell *matHeaderCellDef>Estado</th>
            <td mat-cell *matCellDef="let u">
              <span [ngClass]="u.active ? 'active-badge' : 'inactive-badge'">
                {{ u.active ? 'Activo' : 'Inactivo' }}
              </span>
            </td></ng-container>
          <ng-container matColumnDef="actions"><th mat-header-cell *matHeaderCellDef>Acciones</th>
            <td mat-cell *matCellDef="let u">
              <button mat-stroked-button (click)="toggle(u)">
                {{ u.active ? 'Desactivar' : 'Activar' }}
              </button>
            </td></ng-container>
          <tr mat-header-row *matHeaderRowDef="cols"></tr>
          <tr mat-row *matRowDef="let row; columns: cols;"></tr>
        </table>
      </div>
    </div>
  `,
  styles: [`.admin-page{padding:32px 24px 60px;max-width:1100px;margin:0 auto}
    h1{font-size:1.8rem;font-weight:800;margin-bottom:24px}span{color:var(--yellow)}
    .table-wrap{overflow-x:auto;border-radius:10px}table{width:100%}
    .role-chip,.active-badge,.inactive-badge{padding:3px 10px;border-radius:20px;font-size:0.75rem;font-weight:700}
    .role-admin{background:var(--dark);color:white}.role-user{background:var(--yellow);color:var(--black)}
    .active-badge{background:#E8F5E9;color:#2E7D32}.inactive-badge{background:#FFEBEE;color:#C62828}`]
})
export class AdminUsersComponent implements OnInit {
  users: User[] = [];
  cols = ['name', 'email', 'role', 'active', 'actions'];
  constructor(private userSvc: UserService, private snack: MatSnackBar) {}
  ngOnInit(): void { this.userSvc.getAllUsers().subscribe(u => this.users = u); }
  toggle(u: User): void {
    this.userSvc.toggleActive(u.userId).subscribe({
      next: updated => {
        const i = this.users.findIndex(x => x.userId === u.userId);
        if (i >= 0) this.users[i] = updated;
        this.users = [...this.users];
        this.snack.open('Estado actualizado', '', { duration: 2000, panelClass: 'snack-success' });
      }
    });
  }
}
