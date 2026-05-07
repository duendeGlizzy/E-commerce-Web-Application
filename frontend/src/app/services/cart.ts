import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CartService {

  cartItems: any[] = [];

  constructor() {

    const savedCart = localStorage.getItem('cart');

    if(savedCart){
      this.cartItems = JSON.parse(savedCart);
    }
  }

  addToCart(product: any){

    const id = product.id;

    const existing = this.cartItems.find(
      item => item.productId === id
    );

    const currentStock = existing ? existing.quantity: 0;

    if(currentStock >= product.stock){
      alert(`only ${product.stock} in stock.`);
      return;
    }

    if(existing){
      existing.quantity += 1;
    }else{
      this.cartItems.push({
        productId: id,
        name: product.name,
        price: product.price,
        quantity: 1
      });
    }
    this.saveCart();
  }

  removeFromCart(productId: number){
    this.cartItems =
      this.cartItems.filter(i => i.productId !== productId);
    this.saveCart();

  }

  increase(item: any, stock: number){
    if(item.quantity >= stock){
      alert(`Only ${stock} in stock`);
      return;
    }
    item.quantity += 1;
    this.saveCart();
  }
  decrease(item: any){
    item.quantity -= 1;

    if(item.quantity <= 0){
      this.removeFromCart(item.productId);
    }
    this.saveCart();
  }


  clearCart(){
    this.cartItems = [];
    localStorage.removeItem('cart')
  }

  getCart() {
    return this.cartItems;
  }

  getTotal(){
    return this.cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }
  private saveCart(){
    localStorage.setItem(
      'cart',
      JSON.stringify(this.cartItems)
    );
  }
}
