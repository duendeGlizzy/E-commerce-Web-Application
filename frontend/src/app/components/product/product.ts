import {Component, OnInit} from '@angular/core';
import  { BaseComponent} from '../../shared/base.component';
import {ProductService} from '../../services/product';
import {AsyncPipe, NgForOf, NgIf} from '@angular/common';
import {CategoryService} from '../../services/category';
import {BehaviorSubject, switchMap, map} from 'rxjs';
import { CartService } from '../../services/cart';
import { MatSnackBarModule} from '@angular/material/snack-bar';
import{ MatSnackBar} from '@angular/material/snack-bar';
import{ AuthService} from '../../services/auth';
import { SearchService} from '../../services/search';


@Component({
  selector: 'app-product',
  standalone: true,
  imports: [
    NgForOf,
    NgIf,
    AsyncPipe,
    MatSnackBarModule
  ],
  templateUrl: './product.html',
  styleUrls: ['./product.css']
})
export class Product extends BaseComponent implements OnInit{

  filteredProducts: any[] =[];
  searchTerm: string = '';


  private categorySubject = new BehaviorSubject<number | null>(null);

  private initialized = false;

  products$ = this.categorySubject.pipe(
    switchMap(categoryId =>
      this.productService.getProducts(categoryId ?? undefined)
    ),
    switchMap(products =>
      this.searchService.search$.pipe(
        map(searchTerm => {
          if (!searchTerm) return products;

          return products.filter(p =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase())
          );
        })
      )
    )
  );

  categories: any[] = [];
  selectedCategory: number | null = null;

  ngOnInit() {
    this.loadCategories();

    this.selectedCategory = null;
    this.categorySubject.next(null);
  }

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private cartService: CartService,
    private snackBar: MatSnackBar,
    private authService: AuthService,
    private searchService: SearchService
    ) {
    super();
  }



  private loadCategories() {
    this.categoryService.getCategories().subscribe(data =>{
      this.categories = data;
    });
  }

  selectCategory(categoryId: number | null) {
    this.selectedCategory = categoryId;
    this.categorySubject.next(categoryId);

    this.searchService.setSearch('');
  }

  trackByCategory(index: number, cat: any) {
    return cat.categoryId;
  }

  trackByProduct(index: number, product: any) {
    return product.id;
  }

  addToCart(product: any) {
    if(!this.authService.isLoggedIn()){
      this.snackBar.open('Login to add to cart','close',{
        duration: 3000,
        horizontalPosition:'right',
        verticalPosition:'top',
      });
      return
    }


    this.cartService.addToCart(product);
    this.showItemAdded()
  }


  showItemAdded(){
    this.snackBar.open("Item added successfully", "close",{
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top',
    });
  }


  onSearch(){
    this.searchService.setSearch(this.searchTerm);
  }

}
