import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ProductService } from '../../../core/services/product.service';
import { CategoryService } from '../../../core/services/category.service';
import { Product, ProductType } from '../../../core/models/product.model';
import { Category } from '../../../core/models/category.model';

@Component({
  selector: 'app-admin-products',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatTableModule, MatButtonModule, MatIconModule,
            MatDialogModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatSnackBarModule],
  templateUrl: './admin-products.component.html',
  styleUrl: './admin-products.component.scss'
})
export class AdminProductsComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  displayedColumns = ['name', 'type', 'category', 'price', 'stock', 'actions'];
  showForm = false;
  editingId: number | null = null;
  form: FormGroup;
  types: ProductType[] = ['MAQUINARIA', 'IMPLEMENTO', 'REPUESTO'];

  constructor(
    private fb: FormBuilder,
    private productSvc: ProductService,
    private categorySvc: CategoryService,
    private snack: MatSnackBar
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      price: [0, [Validators.required, Validators.min(0)]],
      stock: [0, Validators.required],
      imageUrl: [''],
      type: ['REPUESTO', Validators.required],
      categoryId: [null]
    });
  }

  ngOnInit(): void {
    this.load();
    this.categorySvc.getAll().subscribe(c => this.categories = c);
  }

  load(): void { this.productSvc.getAll().subscribe(p => this.products = p); }

  openNew(): void { this.editingId = null; this.form.reset({ type: 'REPUESTO', price: 0, stock: 0 }); this.showForm = true; }

  openEdit(p: Product): void {
    this.editingId = p.id;
    this.form.patchValue(p);
    this.showForm = true;
  }

  save(): void {
    if (this.form.invalid) return;
    const obs = this.editingId
      ? this.productSvc.update(this.editingId, this.form.value)
      : this.productSvc.create(this.form.value);
    obs.subscribe({
      next: () => {
        this.snack.open('Guardado correctamente', '', { duration: 2000, panelClass: 'snack-success' });
        this.showForm = false;
        this.load();
      },
      error: () => this.snack.open('Error al guardar', 'Cerrar', { duration: 3000, panelClass: 'snack-error' })
    });
  }

  delete(id: number): void {
    if (!confirm('¿Eliminar este producto?')) return;
    this.productSvc.delete(id).subscribe({
      next: () => { this.snack.open('Eliminado', '', { duration: 2000 }); this.load(); }
    });
  }
}
