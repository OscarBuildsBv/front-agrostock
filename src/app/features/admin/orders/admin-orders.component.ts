import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { OrderService } from '../../../core/services/order.service';
import { Order, OrderStatus } from '../../../core/models/order.model';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatSelectModule, MatIconModule, MatSnackBarModule],
  template: `
    <div class="admin-page">
      <h1>Gestión de <span>Pedidos</span></h1>
      <div class="table-wrap">
        <table mat-table [dataSource]="orders" class="mat-elevation-z2">
          <ng-container matColumnDef="id"><th mat-header-cell *matHeaderCellDef>#</th>
            <td mat-cell *matCellDef="let o">{{ o.id }}</td></ng-container>
          <ng-container matColumnDef="user"><th mat-header-cell *matHeaderCellDef>Usuario</th>
            <td mat-cell *matCellDef="let o">{{ o.userName }}</td></ng-container>
          <ng-container matColumnDef="total"><th mat-header-cell *matHeaderCellDef>Total</th>
            <td mat-cell *matCellDef="let o">S/. {{ o.total | number:'1.2-2' }}</td></ng-container>
          <ng-container matColumnDef="date"><th mat-header-cell *matHeaderCellDef>Fecha</th>
            <td mat-cell *matCellDef="let o">{{ o.createdAt | date:'dd/MM/yyyy' }}</td></ng-container>
          <ng-container matColumnDef="status"><th mat-header-cell *matHeaderCellDef>Estado</th>
            <td mat-cell *matCellDef="let o">
              <mat-select [(value)]="o.status" (selectionChange)="changeStatus(o.id, $event.value)" class="status-select">
                <mat-option *ngFor="let s of statuses" [value]="s">{{ s }}</mat-option>
              </mat-select>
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
    .status-select{font-size:0.85rem}`]
})
export class AdminOrdersComponent implements OnInit {
  orders: Order[] = [];
  cols = ['id', 'user', 'total', 'date', 'status'];
  statuses: OrderStatus[] = ['PENDIENTE','CONFIRMADO','EN_PROCESO','ENVIADO','ENTREGADO','CANCELADO'];

  constructor(private orderSvc: OrderService, private snack: MatSnackBar) {}
  ngOnInit(): void { this.orderSvc.getAllOrders().subscribe(o => this.orders = o); }

  changeStatus(id: number, status: OrderStatus): void {
    this.orderSvc.updateStatus(id, status).subscribe({
      next: () => this.snack.open('Estado actualizado', '', { duration: 2000, panelClass: 'snack-success' }),
      error: () => this.snack.open('Error al actualizar', 'Cerrar', { duration: 3000, panelClass: 'snack-error' })
    });
  }
}
