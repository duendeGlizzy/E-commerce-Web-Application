import { Injectable } from '@angular/core';
import { HttpClient} from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ProductService {

  private apiUrl = `${environment.apiUrl}/products`;

  constructor(private http: HttpClient) {}

  getProducts(categoryId?: number) {

    if (categoryId !== undefined && categoryId !== null) {
      return this.http.get<any[]>(
        `${this.apiUrl}?categoryId=${categoryId}`,{withCredentials: true}
      );
    }

    return this.http.get<any[]>(
      this.apiUrl,{withCredentials: true}
    );
  }
  updateProduct(product:any){
    return this.http.put(
      `${this.apiUrl}/${product.id}`,
      product,
      {withCredentials: true}

    );
  }
  createProduct(product: any){
    return this.http.post(
        this.apiUrl,
      product,
      {withCredentials: true}
    );
  }
  deleteProduct(product: any){
    return this.http.delete(
      `${this.apiUrl}/${product.id}`,
      {withCredentials: true}
    );
  }

}
