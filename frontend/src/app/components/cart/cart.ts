import { Component } from '@angular/core';
import { CartService} from '../../services/cart';
import { OrderService} from '../../services/order';
import { CommonModule} from '@angular/common';
import { ProductService} from '../../services/product';
import { ChangeDetectorRef} from '@angular/core';


@Component({
  selector: 'app-cart',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {

  products: any[] = [];
  productsLoaded = false;

  ngOnInit(){
    this.productService.getProducts().subscribe(data =>{
      this.products = data;
      this.productsLoaded = true;
      this.cdr.detectChanges();


    });
  }

  constructor(
    public cartService: CartService,
    public orderService: OrderService,
    public productService: ProductService,
    private cdr: ChangeDetectorRef
  ) {}

  checkout(){

    const checkoutData = {
      items: this.cartService.getCart()
    };

    this.orderService.checkout(checkoutData)
      .subscribe(()=>{
        alert("Order placed.");
        this.cartService.clearCart();
        this.cdr.detectChanges();
      });

  }
  clearCart(){
    this.cartService.clearCart();
  }

  getStock(productId: number): number {
    const product = this.products.find(
      p => Number(p.id) === Number(productId)
    );
    return product ? product.stock : 0;
  }

  canIncrease(item: any): boolean {

    const product = this.products.find(p =>
      Number(p.id) === Number(item.productId)
    );

    if (!product) return false;

    return item.quantity < product.stock;
  }



}



