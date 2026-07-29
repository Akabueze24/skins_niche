import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';



import { HeaderComponent } from './shared/header/header.component';
import { FooterComponent } from './shared/footer/footer.component';
import { HomeComponent } from './pages/home/home.component';
import { ShopComponent } from './pages/shop/shop.component';
import { NewInComponent } from './pages/new-in/new-in.component';

import { ProductviewComponent } from './pages/productview/productview.component';

import { BestSellersComponent } from './pages/best-sellers/best-sellers.component';
import { CartSideBarComponent } from './shared/header/cart-side-bar/cart-side-bar.component';
import { AuthComponent } from './pages/auth/auth.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToastComponent } from './shared/toast/toast.component';
import { WishlistComponent } from './pages/wishlist/wishlist.component';
import { SlidersComponent } from './shared/sliders/sliders.component';
import { ProductCardComponent } from './shared/product-card/product-card.component';
import { ProductGalleryComponent } from './shared/product-gallery/product-gallery/product-gallery.component';
import { ProductFilterSidebarComponent } from './shared/product-filter-sidebar/product-filter-sidebar/product-filter-sidebar.component';
import { ActiveFiltersComponent } from './shared/active-filters/active-filters/active-filters.component';
import { CheckoutComponent } from './pages/checkout/checkout/checkout.component';


@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    HomeComponent,
    ShopComponent,
    ProductviewComponent,
    BestSellersComponent,
    CartSideBarComponent,
    AuthComponent,
    NewInComponent,
    ToastComponent,
    WishlistComponent,
    SlidersComponent,
    ProductCardComponent,
    ProductGalleryComponent,
    ProductFilterSidebarComponent,
    ActiveFiltersComponent,
    CheckoutComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule

    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
