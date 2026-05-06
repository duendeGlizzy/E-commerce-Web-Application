import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {

  private api = 'http://localhost:8080/api/categories';

  constructor(private http: HttpClient) {}

  getCategories(){
    return this.http.get<any[]>(this.api,{withCredentials: true});
  }

  updateCategory(category : any){
    return this.http.put(
      `http://localhost:8080/api/categories/${category.categoryId}`,
      category,
      {withCredentials: true}
    );
  }

  createCategory(category: any){
   return this.http.post(
      `http://localhost:8080/api/categories`,
      category,
      {withCredentials: true}
    );
  }

  deleteCategory(id: number) {
    return this.http.delete(
      `http://localhost:8080/api/categories/${id}`,
      { withCredentials: true }
    );
  }


}
