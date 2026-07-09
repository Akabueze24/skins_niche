import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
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
import { AuthComponent } from './pages/auth/auth.component';

const routes: Routes = [
  {path: '', component: HomeComponent},
  {path: 'home', component: HomeComponent},
  {path: 'shop', component: ShopComponent},
  {path: 'newIn', component: NewInComponent},
  {path: 'fragrance', component: FragranceComponent},
  {path: 'make-up', component: MakeUpComponent},
  {path: 'care', component: CareComponent},
  {path: 'hair-care', component: HairCareComponent},
  {path: 'product-view/:slug', component: ProductviewComponent},
  {path: 'skin-exclusive', component: SkinExclusiveComponent},
  {path: 'best-sellers', component: BestSellersComponent},
  {path: 'account', component: AuthComponent}
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
