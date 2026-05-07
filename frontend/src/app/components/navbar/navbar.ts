import { Component } from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import { NgIf} from '@angular/common';
import { AuthService} from '../../services/auth';
import {FormsModule} from '@angular/forms';
import { SearchService} from '../../services/search';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, NgIf, FormsModule],
  standalone: true,
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  searchTerm: string='';

  constructor(
    public authService: AuthService,
    private router: Router,
    private searchService: SearchService
  ) {}

  logout(){
    this.authService.logout();
    this.router.navigate(['/products'])
  }


  onSearch(event: Event){
    event.preventDefault();
    this.searchService.setSearch(this.searchTerm);
  }




}
