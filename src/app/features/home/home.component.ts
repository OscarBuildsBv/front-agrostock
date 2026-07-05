import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { ProductService } from '../../core/services/product.service';
import { CategoryService } from '../../core/services/category.service';
import { Product } from '../../core/models/product.model';
import { Category } from '../../core/models/category.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, MatButtonModule, MatCardModule, MatIconModule, MatChipsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];

  constructor(
    private productSvc: ProductService,
    private categorySvc: CategoryService
  ) {}

  ngOnInit(): void {
    this.productSvc.getAll().subscribe(p => this.products = p.slice(0, 8));
    this.categorySvc.getAll().subscribe(c => this.categories = c);
  }

  getTypeLabel(type: string): string {
    return { MAQUINARIA: 'Maquinaria', IMPLEMENTO: 'Implemento', REPUESTO: 'Repuesto' }[type] || type;
  }

  getTypeClass(type: string): string {
    return { MAQUINARIA: 'chip-maquinaria', IMPLEMENTO: 'chip-implemento', REPUESTO: 'chip-repuesto' }[type] || '';
  }
}
