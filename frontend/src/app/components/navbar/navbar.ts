import { Component } from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import { NgIf} from '@angular/common';
import { AuthService} from '../../services/auth';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,NgIf],
  standalone: true,
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  constructor(
    public authService: AuthService,
    private router: Router
  ) {}

  logout(){
    this.authService.logout();
    this.router.navigate(['/products'])
  }




}
