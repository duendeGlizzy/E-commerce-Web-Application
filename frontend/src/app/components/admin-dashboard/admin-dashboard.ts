import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {ProductService } from '../../services/product';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../../services/category';
import { UserService } from '../../services/user';


@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,

  ],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})

export class AdminDashboard {

  categories: any[] = [];
  selectedCategory: any = null;
  products: any[] = [];
  selectedProduct: any = null;
  isEditingProd = false;
  isAddingProd = false;
  isEditingCat = false;
  isAddingCat = false;
  users: any[] = [];
  selectedUser: any = null;
  isEditingUser = false;
  isAddingUser = false;
  newUser = {
    username: '',
    email: '',
    password: '',
    role: 'USER'
  };
  newProduct ={
    name: '',
    description: '',
    price: 0.0,
    stock: 0,
    categoryId: null
  };
  newCategory = {
    name: '',
    description: ''
  };




  constructor(private router: Router,
              private productService: ProductService,
              private categoryService: CategoryService,
              private cdr: ChangeDetectorRef,
              private userService: UserService) {}

  ngOnInit(){
    this.loadProducts();
    this.loadCategories();
    this.loadUsers();
  }

  loadProducts(){
    this.productService.getProducts().subscribe(data =>{
      this.products = data;
      this.cdr.detectChanges();
    })
  }
  editProduct(product:any){
    this.selectedProduct = {...product};
    this.isEditingProd = true;
  }
  saveProduct(){
    this.productService.updateProduct(this.selectedProduct).subscribe(()=>{
      this.loadProducts();
      this.isEditingProd = false;
      this.selectedProduct = null;
    });
  }
  createProduct(){
    this.productService.createProduct(this.newProduct).subscribe(()=>{
      this.loadProducts();
      this.newProduct ={
        name: '',
        description: '',
        price: 0.0,
        stock: 0,
        categoryId: null
      }
      this.isAddingProd = false;
    })
  }
  deleteProduct(){
    this.productService.deleteProduct(this.selectedProduct).subscribe(()=>{
      this.loadProducts();
      this.isEditingProd = false;
      this.selectedProduct = null;
    });
  }

  loadCategories(){
    this.categoryService.getCategories().subscribe(data =>{
      this.categories = data;
      this.cdr.detectChanges();
    })
  }
  getCategoryName(categoryId: number){
    return this.categories.find(c => c.categoryId === categoryId)?.name;
  }
  editCategories(category:any){
    this.selectedCategory = {...category};
    this.isEditingCat = true;
  }
  saveCategory(){
    this.categoryService.updateCategory(this.selectedCategory).subscribe(()=>{
      this.loadCategories();
      this.isEditingCat = false;
      this.selectedCategory = null;
      });
  }
  createCategory(){
    this.categoryService.createCategory(this.newCategory).subscribe(()=>{
      this.loadCategories();
      this.newCategory ={
        name: '',
        description: ''
      }
      this.isAddingCat = false;
    });
  }
  deleteCategory() {

    console.log("DELETE CALLED - selectedCategory =", this.selectedCategory);
    console.log("DELETE CALLED - id =", this.selectedCategory?.categoryId);
    const id = this.selectedCategory?.categoryId;

    if (!id) {
      console.error("No category selected:", this.selectedCategory);
      return;
    }

    this.categoryService.deleteCategory(id).subscribe({
      next: () => {
        this.loadCategories();
        this.isEditingCat = false;
        this.selectedCategory = null;
      },
      error: (err) =>
        alert(err.error?.message || "Cannot delete category with products")
    });
  }

  loadUsers(){
    this.userService.getUsers().subscribe(data=>{
      this.users = data;
      this.cdr.detectChanges();
    });
  }
  editUsers(user:any){
    this.selectedUser = {...user};
    this.isEditingUser = true;
  }
  saveUser(){
    this.userService.updateUser(this.selectedUser).subscribe(()=>{
      this.loadUsers();
      this.isEditingUser = false;
      this.selectedUser = null;
    });
  }
  createUser(){
    this.userService.createUser(this.newUser).subscribe(()=>{
      this.loadUsers();
      this.newUser = {
        username: '',
        email: '',
        password: '',
        role: 'USER'
      };
      this.isAddingUser = false;
    });
  }
  deleteUser(){
    this.userService.deleteUser(this.selectedUser).subscribe(()=>{
      this.loadUsers();
      this.isEditingUser = false;
      this.selectedUser = null;
    });
  }




}
