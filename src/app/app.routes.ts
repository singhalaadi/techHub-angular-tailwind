import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { ProductsComponent } from './components/products/products';
import { ProductDetailComponent } from './components/products/product-detail';
import { CartComponent } from './components/cart/cart';
import { AboutComponent } from './components/about/about';
import { AuthComponent } from './components/auth/auth';
import { CheckoutComponent } from './components/checkout/checkout';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'product/:id', component: ProductDetailComponent },
  { path: 'cart', component: CartComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'login', component: AuthComponent },
  { path: 'signup', component: AuthComponent },
  { path: 'about', component: AboutComponent },
  { path: '**', redirectTo: '' }
];
