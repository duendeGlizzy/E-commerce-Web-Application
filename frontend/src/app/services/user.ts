import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class UserService {

  private apiUrl = 'http://localhost:8080/api/users';

  constructor(private http: HttpClient) {}

  getUsers(){
    return this.http.get<any>(
      `http://localhost:8080/api/users`,
      {withCredentials: true}
    );
  }

  updateUser(user:any){
    return this.http.put(
      `http://localhost:8080/api/users/${user.userId}`,
      user,
      {withCredentials: true}
    );
  }
  createUser(user: any){
    return this.http.post(
      `http://localhost:8080/api/users`,
      user,
      {withCredentials: true}
    )
  }
  deleteUser(user:any){
    return this.http.delete(
      `http://localhost:8080/api/users/${user.userId}`,
      {withCredentials: true}
    );
  }






}
