import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { OrderService } from '../../../core/services/order.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule, MatButtonModule,
            MatFormFieldModule, MatInputModule, MatSnackBarModule],
  template: `
    <div class="page-header"><div class="container"><h1>Confirmar <span>Pedido</span></h1></div></div>
    <div class="container checkout-page">
      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Notas del pedido (opcional)</mat-label>
          <textarea matInput formControlName="notes" rows="4" placeholder="Ej: Entregar en almacén principal..."></textarea>
        </mat-form-field>
        <div class="actions">
          <a routerLink="/cart" mat-stroked-button>← Volver al carrito</a>
          <button type="submit" mat-raised-button class="btn-primary" [disabled]="loading">
            {{ loading ? 'Procesando...' : 'Confirmar Pedido' }}
          </button>
        </div>
      </form>
    </div>
  `,
  styles: [`.page-header{background:var(--black);padding:40px 0}h1{color:white;font-size:2rem;font-weight:800}span{color:var(--yellow)}
    .checkout-page{padding:40px 0 60px;max-width:600px}.full-width{width:100%}
    .actions{display:flex;gap:16px;margin-top:16px}`]
})
export class CheckoutComponent {
  form: FormGroup;
  loading = false;

  constructor(private fb: FormBuilder, private orderSvc: OrderService,
              private router: Router, private snack: MatSnackBar) {
    this.form = this.fb.group({ notes: [''] });
  }

  onSubmit(): void {
    this.loading = true;
    this.orderSvc.createOrder(this.form.value.notes).subscribe({
      next: order => {
        this.snack.open('¡Pedido creado exitosamente!', '', { duration: 3000, panelClass: 'snack-success' });
        this.router.navigate(['/orders', order.id]);
      },
      error: () => {
        this.loading = false;
        this.snack.open('Error al crear el pedido', 'Cerrar', { duration: 3000, panelClass: 'snack-error' });
      }
    });
  }
}
