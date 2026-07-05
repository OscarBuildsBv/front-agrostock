import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ProductService } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';
import { AuthService } from '../../../core/services/auth.service';
import { Product } from '../../../core/models/product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, MatButtonModule, MatIconModule,
            MatSnackBarModule, MatProgressSpinnerModule],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss'
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  loading = true;
  quantity = 1;
  addingToCart = false;

  constructor(
    private route: ActivatedRoute,
    private productSvc: ProductService,
    private cartSvc: CartService,
    public auth: AuthService,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.productSvc.getById(id).subscribe({
      next: p => { this.product = p; this.loading = false; },
      error: () => this.loading = false
    });
  }

  addToCart(): void {
    if (!this.product) return;
    if (!this.auth.isLoggedIn()) {
      this.snack.open('Inicia sesión para agregar al carrito', 'Iniciar sesión', { duration: 3000 });
      return;
    }
    this.addingToCart = true;
    this.cartSvc.addItem(this.product.id, this.quantity).subscribe({
      next: () => {
        this.addingToCart = false;
        this.snack.open('Producto agregado al carrito', '✓', { duration: 2500, panelClass: 'snack-success' });
      },
      error: () => {
        this.addingToCart = false;
        this.snack.open('Error al agregar', 'Cerrar', { duration: 3000, panelClass: 'snack-error' });
      }
    });
  }

  getTypeLabel(type: string): string {
    return { MAQUINARIA: 'Maquinaria', IMPLEMENTO: 'Implemento', REPUESTO: 'Repuesto' }[type] || type;
  }
}
