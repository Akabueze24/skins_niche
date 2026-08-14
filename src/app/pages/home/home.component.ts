import { AfterViewInit, Component, OnInit } from '@angular/core';
import { ProductService } from 'src/app/core/services/product-service/product.service';
import { Product } from 'src/app/core/models/product.model';
import { Router } from '@angular/router';
import { CartService } from 'src/app/core/services/cart-service/cart.service';
import { WishlistService } from 'src/app/core/services/wishlist-service/wishlist.service';

declare var $: any;

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit {


  newArrivals: Product[] = [];

  bestSellers: Product[] = [];



  constructor(
    private productService: ProductService,
    private router: Router,
    private cartService: CartService,
    private wishlistService: WishlistService
  ) { }



  ngOnInit() {

    const products = this.productService.getProducts();


    this.newArrivals = products.filter(product =>
      product.collections?.includes('new-arrivals')
    );


    this.bestSellers = products.filter(product =>
      product.collections?.includes('best-sellers')
    );


  }






}