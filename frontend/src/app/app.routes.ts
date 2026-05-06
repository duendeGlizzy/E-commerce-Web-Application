import { MainLayout } from './components/main-layout/main-layout';
import { Product } from './components/product/product';
import { Login } from './components/login/login';
import { AdminDashboard} from './components/admin-dashboard/admin-dashboard';
import { Routes} from '@angular/router';

export const routes: Routes = [

  // 🔐 public auth route (no layout)
  { path: 'login', component: Login },

  // 🧱 everything else uses layout
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', redirectTo: 'products', pathMatch: 'full' },
      { path: 'admin/dashboard', component: AdminDashboard},
      { path: 'products', component: Product }
    ]
  }
];
