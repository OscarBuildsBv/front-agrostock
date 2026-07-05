import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { ProductService } from '../../core/services/product.service';
import { CategoryService } from '../../core/services/category.service';
import { Product, ProductType } from '../../core/models/product.model';
import { Category } from '../../core/models/category.model';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule, MatButtonModule, MatCardModule,
            MatIconModule, MatFormFieldModule, MatInputModule, MatSelectModule,
            MatChipsModule, MatProgressSpinnerModule],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.scss'
})
export class CatalogComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  loading = false;
  searchCtrl = new FormControl('');
  selectedType: ProductType | '' = '';
  selectedCategory: number | '' = '';

  constructor(
    private productSvc: ProductService,
    private categorySvc: CategoryService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.categorySvc.getAll().subscribe(c => this.categories = c);

    // Leer query params al cargar
    this.route.queryParams.subscribe(params => {
      this.selectedType = params['type'] || '';
      this.loadProducts();
    });

    // Buscar mientras el usuario escribe (debounce 400ms)
    this.searchCtrl.valueChanges.pipe(
      debounceTime(400),
      distinctUntilChanged()
    ).subscribe(q => {
      if (q && q.length >= 2) {
        this.productSvc.search(q).subscribe(p => this.products = p);
      } else {
        this.loadProducts();
      }
    });
  }

  loadProducts(): void {
    this.loading = true;
    const type = this.selectedType || undefined;
    const cat = this.selectedCategory || undefined;
    this.productSvc.getAll(type as ProductType, cat as number).subscribe({
      next: p => { this.products = p; this.loading = false; },
      error: () => this.loading = false
    });
  }

  onTypeChange(type: ProductType | ''): void {
    this.selectedType = type;
    this.loadProducts();
  }

  onCategoryChange(id: number | ''): void {
    this.selectedCategory = id;
    this.loadProducts();
  }

  getTypeLabel(type: string): string {
    return { MAQUINARIA: 'Maquinaria', IMPLEMENTO: 'Implemento', REPUESTO: 'Repuesto' }[type] || type;
  }

  getTypeClass(type: string): string {
    return { MAQUINARIA: 'chip-maquinaria', IMPLEMENTO: 'chip-implemento', REPUESTO: 'chip-repuesto' }[type] || '';
  }
}
