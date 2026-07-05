import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { OrderService } from '../../../core/services/order.service';
import { Order } from '../../../core/models/order.model';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, MatButtonModule],
  template: `
    <div class="container detail-page" *ngIf="order">
      <a routerLink="/orders" mat-button>← Mis pedidos</a>
      <h1>Pedido #{{ order.id }}</h1>
      <p>Estado: <strong>{{ order.status }}</strong> | Fecha: {{ order.createdAt | date:'dd/MM/yyyy HH:mm' }}</p>
      <table class="items-table">
        <thead><tr><th>Producto</th><th>Cant.</th><th>Precio</th><th>Subtotal</th></tr></thead>
        <tbody>
          <tr *ngFor="let item of order.items">
            <td>{{ item.productName }}</td>
            <td>{{ item.quantity }}</td>
            <td>S/. {{ item.price | number:'1.2-2' }}</td>
            <td>S/. {{ item.subtotal | number:'1.2-2' }}</td>
          </tr>
        </tbody>
        <tfoot><tr><td colspan="3"><strong>TOTAL</strong></td><td><strong>S/. {{ order.total | number:'1.2-2' }}</strong></td></tr></tfoot>
      </table>
      <p *ngIf="order.notes"><em>Notas: {{ order.notes }}</em></p>
    </div>
  `,
  styles: [`.detail-page{padding:32px 0 60px;max-width:800px}h1{font-size:1.8rem;font-weight:800;margin:16px 0}
    .items-table{width:100%;border-collapse:collapse;background:white;border-radius:8px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.06)}
    th{background:var(--black);color:white;padding:12px 16px;text-align:left}
    td{padding:12px 16px;border-bottom:1px solid var(--gray-light)}
    tfoot td{font-size:1.1rem;background:var(--gray-light)}`]
})
export class OrderDetailComponent implements OnInit {
  order: Order | null = null;
  constructor(private route: ActivatedRoute, private orderSvc: OrderService) {}
  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.orderSvc.getById(id).subscribe(o => this.order = o);
  }
}
