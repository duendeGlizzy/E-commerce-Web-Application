import { Component } from '@angular/core';
import { Router} from '@angular/router';
import {FormsModule} from '@angular/forms';
import{ NgIf} from '@angular/common';
import { AuthService} from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    NgIf,
    FormsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  username= '';
  password = '';

  constructor(private router: Router,
              private authService: AuthService) {}


  login() {
    this.authService.login(this.username, this.password).subscribe(res => {

      // save role locally
      localStorage.setItem('role', res.role);

      // redirect based on role
      if (res.role === 'ADMIN') {
        this.router.navigate(['admin/dashboard']);
      } else {
        this.router.navigate(['/products']);
      }
    });
  }













}
