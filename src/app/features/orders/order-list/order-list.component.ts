import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { OrderService } from '../../../core/services/order.service';
import { Order } from '../../../core/models/order.model';

@Component({
  selector: 'app-order-list',
  standalone: true,
  imports: [CommonModule, RouterLink, MatButtonModule, MatIconModule, MatChipsModule],
  template: `
    <div class="page-header"><div class="container"><h1>Mis <span>Pedidos</span></h1></div></div>
    <div class="container orders-page">
      <div *ngIf="orders.length === 0" class="empty"><mat-icon>receipt_long</mat-icon><p>No tienes pedidos aún</p></div>
      <div *ngFor="let o of orders" class="order-card">
        <div class="order-meta">
          <strong>Pedido #{{ o.id }}</strong>
          <span class="status-chip" [ngClass]="'status-' + o.status.toLowerCase()">{{ o.status }}</span>
        </div>
        <p class="order-date">{{ o.createdAt | date:'dd/MM/yyyy HH:mm' }}</p>
        <p class="order-total">Total: <strong>S/. {{ o.total | number:'1.2-2' }}</strong></p>
        <a [routerLink]="['/orders', o.id]" mat-stroked-button>Ver detalle →</a>
      </div>
    </div>
  `,
  styles: [`.page-header{background:var(--black);padding:40px 0}h1{color:white;font-size:2rem;font-weight:800}span{color:var(--yellow)}
    .orders-page{padding:40px 0 60px;max-width:800px}
    .empty{display:flex;flex-direction:column;align-items:center;padding:60px 0;color:var(--gray);gap:12px;mat-icon{font-size:48px}}
    .order-card{background:white;border-radius:8px;padding:20px;margin-bottom:16px;box-shadow:0 2px 8px rgba(0,0,0,0.06);display:flex;align-items:center;gap:20px;flex-wrap:wrap}
    .order-meta{display:flex;align-items:center;gap:12px;flex:1}
    .order-date{color:var(--gray);font-size:0.85rem;margin:0}
    .order-total{font-size:0.95rem;margin:0}
    .status-chip{padding:4px 10px;border-radius:20px;font-size:0.75rem;font-weight:700;text-transform:uppercase}
    .status-pendiente{background:#FFF3E0;color:#E65100}
    .status-confirmado{background:#E8F5E9;color:#2E7D32}
    .status-entregado{background:#E3F2FD;color:#1565C0}
    .status-cancelado{background:#FFEBEE;color:#C62828}`]
})
export class OrderListComponent implements OnInit {
  orders: Order[] = [];
  constructor(private orderSvc: OrderService) {}
  ngOnInit(): void { this.orderSvc.getMyOrders().subscribe(o => this.orders = o); }
}
