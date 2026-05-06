import {Component, OnInit} from '@angular/core';
import  { BaseComponent} from '../../shared/base.component';
import {ProductService} from '../../services/product';
import {AsyncPipe, NgForOf, NgIf} from '@angular/common';
import {CategoryService} from '../../services/category';
import {BehaviorSubject, switchMap} from 'rxjs';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [
    NgForOf,
    NgIf,
    AsyncPipe
  ],
  templateUrl: './product.html',
  styleUrls: ['./product.css']
})
export class Product extends BaseComponent implements OnInit{
  private categorySubject = new BehaviorSubject<number | null>(null);

  private initialized = false;

  products$ = this.categorySubject.pipe(
    switchMap(categoryId =>
      this.productService.getProducts(categoryId ?? undefined)
    )
  );

  categories: any[] = [];
  selectedCategory: number | null = null;

  ngOnInit() {
    this.loadCategories();

    this.selectedCategory = null;

    this.categorySubject.pipe(
      switchMap(categoryId =>
        this.productService.getProducts(categoryId ?? undefined)
      )
    )

    // ✅ trigger initial load properly
    this.categorySubject.next(null);
  }

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService
    ) {
    super();
  }



  private loadCategories() {
    this.categoryService.getCategories().subscribe(data =>{
      console.log("CATEGORIES", data);
      this.categories = data;
    });
  }

  selectCategory(categoryId: number | null) {
    this.selectedCategory = categoryId;
    this.categorySubject.next(categoryId);
  }

  trackByCategory(index: number, cat: any) {
    return cat.categoryId;
  }

  trackByProduct(index: number, product: any) {
    return product.id;
  }
}
