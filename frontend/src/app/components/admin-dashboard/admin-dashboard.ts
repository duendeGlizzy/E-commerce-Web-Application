import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {ProductService } from '../../services/product';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../../services/category';
import { UserService } from '../../services/user';
import { OrderService} from '../../services/order';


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

  productInvalid = false;
  categoryInvalid = false;
  userInvalid = false;
  orders: any[] = [];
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
              private orderService: OrderService,
              private userService: UserService) {}

  ngOnInit(){
    this.loadProducts();
    this.loadCategories();
    this.loadUsers();
    this.loadOrders();
  }

  validateProduct(){
    const p = this.selectedProduct || this.newProduct;

    this.productInvalid =
      !p?.name ||
      !p?.description ||
      p?.price <= 0 ||
      p?.stock < 0;
  }

  validateCategory(){
    const c = this.selectedCategory || this.newCategory;

    this.categoryInvalid =
      !c?.name ||
      !c?.description;
  }

  validateUser(){
    const u = this.selectedUser || this.newUser;

    this.userInvalid =
      !u?.username ||
      !u?.emial ||
      !u?.password ||
      !u?.role;
  }






  loadOrders(){
    return this.orderService.getOrders().subscribe(data =>{
      this.orders = data;
      this.cdr.detectChanges();
    });
  }

  loadProducts(){
    this.productService.getProducts().subscribe(data =>{
      this.products = data;
      this.cdr.detectChanges();
    });
  }
  editProduct(product:any){
    this.selectedProduct = {...product};
    this.isEditingProd = true;
  }
  saveProduct(){

    this.validateProduct()
    if(this.productInvalid){
      alert("Please fill out all fields correctly");
      return;
    }

    this.productService.updateProduct(this.selectedProduct).subscribe(()=>{
      this.loadProducts();
      this.isEditingProd = false;
      this.selectedProduct = null;
    });
  }
  createProduct(){

    if (!this.newProduct.name || !this.newProduct.description ||
      this.newProduct.price <= 0 || this.newProduct.stock < 0) {
      alert("Fill out all fields correctly");
      return;
    }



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
    this.validateCategory();

    if(this.categoryInvalid){
      alert("Please fill all fields correctly");
      return;
    }


    this.categoryService.updateCategory(this.selectedCategory).subscribe(()=>{
      this.loadCategories();
      this.isEditingCat = false;
      this.selectedCategory = null;
      });
  }
  createCategory(){
    if (!this.newCategory.name || !this.newCategory.description) {
      alert("Please fill out all fields correctly");
      return;
    }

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
    this.validateUser();

    if(this.userInvalid){
      alert("Please fill all user fields correctly");
      return;
    }

    this.userService.updateUser(this.selectedUser).subscribe(()=>{
      this.loadUsers();
      this.isEditingUser = false;
      this.selectedUser = null;
    });
  }
  createUser(){
    if (!this.newUser.username ||
      !this.newUser.email ||
      !this.newUser.password ||
      !this.newUser.role) {
      alert("Please fill out all fields Correctly");
      return;
    }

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
