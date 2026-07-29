import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ShopComponent } from './pages/shop/shop.component';
import { ProductviewComponent } from './pages/productview/productview.component';
import { AuthComponent } from './pages/auth/auth.component';
import { WishlistComponent } from './pages/wishlist/wishlist.component';
import { CheckoutComponent } from './pages/checkout/checkout/checkout.component';
import { authGuard } from './core/guards/auth.guard';

const routes: Routes = [
  { path: '', component: HomeComponent },

  { path: 'home', component: HomeComponent },

  { path: 'shop', component: ShopComponent },

  { path: 'product-view/:slug', component: ProductviewComponent },

  { path: 'auth', component: AuthComponent },

  {path: 'wishlist', component: WishlistComponent},

  {path: 'checkout', component: CheckoutComponent, canActivate: [authGuard]}
];



@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      scrollPositionRestoration: 'top',
      anchorScrolling: 'enabled'
    })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
