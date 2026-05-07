import { MainLayout } from './components/main-layout/main-layout';
import { Product } from './components/product/product';
import { Login } from './components/login/login';
import { AdminDashboard} from './components/admin-dashboard/admin-dashboard';
import { Routes} from '@angular/router';
import {Cart} from './components/cart/cart';
import {AdminReport} from './components/admin-report/admin-report';

export const routes: Routes = [

  { path: 'login', component: Login },

  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', redirectTo: 'products', pathMatch: 'full' },
      { path: 'admin/dashboard', component: AdminDashboard},
      { path: 'products', component: Product },
      {path: 'cart', component: Cart},
      {path: 'admin/report', component: AdminReport}
    ]
  }
];
