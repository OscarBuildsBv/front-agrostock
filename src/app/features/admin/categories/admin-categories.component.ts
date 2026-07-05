import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CategoryService } from '../../../core/services/category.service';
import { Category } from '../../../core/models/category.model';

@Component({
  selector: 'app-admin-categories',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatTableModule, MatButtonModule,
            MatIconModule, MatFormFieldModule, MatInputModule, MatSnackBarModule],
  template: `
    <div class="admin-page">
      <div class="page-hdr">
        <h1>Gestión de <span>Categorías</span></h1>
        <button mat-raised-button class="btn-primary" (click)="openNew()"><mat-icon>add</mat-icon> Nueva Categoría</button>
      </div>
      <div *ngIf="showForm" class="form-panel">
        <form [formGroup]="form" (ngSubmit)="save()">
          <mat-form-field appearance="outline"><mat-label>Nombre</mat-label><input matInput formControlName="name"></mat-form-field>
          <mat-form-field appearance="outline"><mat-label>Descripción</mat-label><input matInput formControlName="description"></mat-form-field>
          <div class="form-actions">
            <button type="button" mat-stroked-button (click)="showForm=false">Cancelar</button>
            <button type="submit" mat-raised-button class="btn-primary">Guardar</button>
          </div>
        </form>
      </div>
      <table mat-table [dataSource]="categories" class="mat-elevation-z2 full-table">
        <ng-container matColumnDef="name"><th mat-header-cell *matHeaderCellDef>Nombre</th>
          <td mat-cell *matCellDef="let c">{{ c.name }}</td></ng-container>
        <ng-container matColumnDef="description"><th mat-header-cell *matHeaderCellDef>Descripción</th>
          <td mat-cell *matCellDef="let c">{{ c.description || '—' }}</td></ng-container>
        <ng-container matColumnDef="actions"><th mat-header-cell *matHeaderCellDef>Acciones</th>
          <td mat-cell *matCellDef="let c">
            <button mat-icon-button (click)="edit(c)"><mat-icon>edit</mat-icon></button>
            <button mat-icon-button color="warn" (click)="delete(c.id)"><mat-icon>delete</mat-icon></button>
          </td></ng-container>
        <tr mat-header-row *matHeaderRowDef="cols"></tr>
        <tr mat-row *matRowDef="let row; columns: cols;"></tr>
      </table>
    </div>
  `,
  styles: [`.admin-page{padding:32px 24px 60px;max-width:800px;margin:0 auto}
    .page-hdr{display:flex;justify-content:space-between;align-items:center;margin-bottom:24px}
    h1{font-size:1.8rem;font-weight:800}span{color:var(--yellow)}
    .form-panel{background:white;border-radius:10px;padding:24px;margin-bottom:24px;box-shadow:0 2px 8px rgba(0,0,0,0.08)}
    form{display:flex;gap:12px;flex-wrap:wrap;align-items:flex-start}
    mat-form-field{min-width:200px}.form-actions{display:flex;gap:8px}
    .full-table{width:100%;border-radius:10px;overflow:hidden}`]
})
export class AdminCategoriesComponent implements OnInit {
  categories: Category[] = [];
  cols = ['name', 'description', 'actions'];
  showForm = false;
  editingId: number | null = null;
  form: FormGroup;

  constructor(private fb: FormBuilder, private catSvc: CategoryService, private snack: MatSnackBar) {
    this.form = this.fb.group({ name: ['', Validators.required], description: [''] });
  }

  ngOnInit(): void { this.load(); }
  load(): void { this.catSvc.getAll().subscribe(c => this.categories = c); }
  openNew(): void { this.editingId = null; this.form.reset(); this.showForm = true; }
  edit(c: Category): void { this.editingId = c.id; this.form.patchValue(c); this.showForm = true; }

  save(): void {
    const obs = this.editingId ? this.catSvc.update(this.editingId, this.form.value) : this.catSvc.create(this.form.value);
    obs.subscribe({ next: () => { this.snack.open('Guardado', '', { duration: 2000, panelClass: 'snack-success' }); this.showForm = false; this.load(); } });
  }

  delete(id: number): void {
    if (!confirm('¿Eliminar esta categoría?')) return;
    this.catSvc.delete(id).subscribe({ next: () => { this.snack.open('Eliminado', '', { duration: 2000 }); this.load(); } });
  }
}
