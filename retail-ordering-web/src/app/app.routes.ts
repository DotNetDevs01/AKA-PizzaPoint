import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login.component';
import { RegisterComponent } from './features/auth/register.component';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { CustomerShellComponent } from './features/customer/customer-shell.component';
import { CatalogComponent } from './features/customer/catalog.component';
import { CartComponent } from './features/customer/cart.component';
import { OrdersComponent } from './features/customer/orders.component';
import { AdminDashboardComponent } from './features/admin/admin-dashboard.component';

export const routes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'login' },
	{ path: 'login', component: LoginComponent },
	{ path: 'register', component: RegisterComponent },
	{
		path: 'customer',
		component: CustomerShellComponent,
		canActivate: [authGuard, roleGuard],
		data: { role: 'Customer' },
		children: [
			{ path: '', pathMatch: 'full', redirectTo: 'catalog' },
			{ path: 'catalog', component: CatalogComponent },
			{ path: 'cart', component: CartComponent },
			{ path: 'orders', component: OrdersComponent }
		]
	},
	{
		path: 'admin',
		component: AdminDashboardComponent,
		canActivate: [authGuard, roleGuard],
		data: { role: 'Admin' }
	},
	{ path: '**', redirectTo: 'login' }
];
