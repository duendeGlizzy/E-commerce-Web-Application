import { Injectable } from '@angular/core';
import { HttpClient} from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class OrderService {

  private api = `${environment.apiUrl}/orders`;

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
      this.api,
      {withCredentials: true}
    );
  }



}
