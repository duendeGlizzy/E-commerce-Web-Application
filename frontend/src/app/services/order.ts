import { Injectable } from '@angular/core';
import { HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class OrderService {

  private api = `http://localhost:8080/api/orders`;

  constructor(private http: HttpClient) {}

  checkout(cart: { items: any[] }){

    return this.http.post(
      `${this.api}/checkout`,
      cart,
      {withCredentials: true}
    );
  }

  getOrders(){
    return this.http.get<any[]>(
      `http://localhost:8080/api/orders`,
      {withCredentials: true}
    );
  }



}
