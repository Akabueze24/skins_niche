import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { CarouselModule } from 'ngx-owl-carousel-o';

import { HeaderComponent } from './shared/header/header.component';
import { FooterComponent } from './shared/footer/footer.component';
import { HomeComponent } from './pages/home/home.component';
import { ShopComponent } from './pages/shop/shop.component';
import { NewInComponent } from './pages/new-in/new-in.component';
import { FragranceComponent } from './pages/fragrance/fragrance.component';
import { MakeUpComponent } from './pages/make-up/make-up.component';
import { CareComponent } from './pages/care/care.component';
import { HairCareComponent } from './pages/hair-care/hair-care.component';
import { ProductviewComponent } from './pages/productview/productview.component';
import { SkinExclusiveComponent } from './pages/skin-exclusive/skin-exclusive.component';
import { BestSellersComponent } from './pages/best-sellers/best-sellers.component';
import { CartSideBarComponent } from './shared/header/cart-side-bar/cart-side-bar.component';
import { AuthComponent } from './pages/auth/auth.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    HomeComponent,
    ShopComponent,
    NewInComponent,
    FragranceComponent,
    MakeUpComponent,
    CareComponent,
    HairCareComponent,
    ProductviewComponent,
    SkinExclusiveComponent,
    BestSellersComponent,
    CartSideBarComponent,
    AuthComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CarouselModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
