import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CartService } from '../../core/services/cart.service';
import { Cart, CartItem } from '../../core/models/cart.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink, MatButtonModule, MatIconModule, MatSnackBarModule, MatProgressSpinnerModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent implements OnInit {
  cart: Cart | null = null;
  loading = true;

  constructor(private cartSvc: CartService, private snack: MatSnackBar) {}

  ngOnInit(): void { this.loadCart(); }

  loadCart(): void {
    this.loading = true;
    this.cartSvc.getCart().subscribe({
      next: c => { this.cart = c; this.loading = false; },
      error: () => this.loading = false
    });
  }

  updateQty(item: CartItem, qty: number): void {
    if (qty < 1) return;
    this.cartSvc.updateItem(item.itemId, qty).subscribe(c => this.cart = c);
  }

  remove(item: CartItem): void {
    this.cartSvc.removeItem(item.itemId).subscribe({
      next: c => { this.cart = c; this.snack.open('Producto eliminado', '', { duration: 2000 }); }
    });
  }

  clearCart(): void {
    this.cartSvc.clearCart().subscribe(() => {
      this.cart = { items: [], total: 0 };
      this.snack.open('Carrito vaciado', '', { duration: 2000 });
    });
  }
}
