import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../services/order';
import { ProductService } from '../../services/product';
import { CategoryService } from '../../services/category';

@Component({
  selector: 'app-admin-report',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-report.html',
  styleUrl: './admin-report.css',
})
export class AdminReport {

  orders: any[] = [];
  orderItems: any[] = [];
  products: any[] = [];
  categories: any[] = [];

  today = new Date();

  constructor(
    private orderService: OrderService,
    private productService: ProductService,
    private categoryService: CategoryService
  ) {}

  ngOnInit() {
    this.loadReport();
  }

  loadReport() {

    this.orderService.getOrders().subscribe(data => {


      this.orders = data;

      this.orderItems = [];

      data.forEach((o: any) => {
        if (o.items && Array.isArray(o.items)) {
          o.items.forEach((i: any) => {
            this.orderItems.push({
              orderId: o.orderId,
              productName: i.productName,
              quantity: i.quantity,
              price: i.price
            });
          });
        }
      });
    });

    this.productService.getProducts().subscribe(data => {
      this.products = data;
    });

    this.categoryService.getCategories().subscribe(data => {
      this.categories = data;
    });
  }
}
