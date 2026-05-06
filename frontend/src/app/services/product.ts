import { Injectable } from '@angular/core';
import { HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ProductService {

  private apiUrl = 'http://localhost:8080/api/products';

  constructor(private http: HttpClient) {}

  getProducts(categoryId?: number) {

    if (categoryId !== undefined && categoryId !== null) {
      return this.http.get<any[]>(
        `http://localhost:8080/api/products?categoryId=${categoryId}`,{withCredentials: true}
      );
    }

    return this.http.get<any[]>(
      `http://localhost:8080/api/products`,{withCredentials: true}
    );
  }
  updateProduct(product:any){
    return this.http.put(
      `http://localhost:8080/api/products/${product.id}`,
      product,
      {withCredentials: true}

    );
  }
  createProduct(product: any){
    return this.http.post(
        `http://localhost:8080/api/products`,
      product,
      {withCredentials: true}
    );
  }
  deleteProduct(product: any){
    return this.http.delete(
      `http://localhost:8080/api/products/${product.id}`,
      {withCredentials: true}
    );
  }

}
