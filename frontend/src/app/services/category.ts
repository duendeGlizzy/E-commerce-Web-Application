import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {

  private api = `${environment.apiUrl}/categories`;

  constructor(private http: HttpClient) {}

  getCategories(){
    return this.http.get<any[]>(this.api,{withCredentials: true});
  }

  updateCategory(category : any){
    return this.http.put(
      `${this.api}/${category.categoryId}`,
      category,
      {withCredentials: true}
    );
  }

  createCategory(category: any){
   return this.http.post(
      this.api,
      category,
      {withCredentials: true}
    );
  }

  deleteCategory(id: number) {
    return this.http.delete(
      `${this.api}/${id}`,
      { withCredentials: true }
    );
  }


}
