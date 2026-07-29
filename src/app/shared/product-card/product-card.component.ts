import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

import { Product } from 'src/app/core/models/product.model';

import { CartService } from 'src/app/core/services/cart-service/cart.service';
import { WishlistService } from 'src/app/core/services/wishlist-service/wishlist.service';


@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent {


  @Input() product!: Product;


  constructor(
    private cartService: CartService,
    private wishlistService: WishlistService,
    private router: Router
  ) {}



  // ==============================
  // PRODUCT DETAILS
  // ==============================

  viewProduct(): void {

    this.router.navigate([
      '/product-view',
      this.product.slug
    ]);

  }





  // ==============================
  // CART
  // ==============================

  addToCart(): void {


    const added = this.cartService.addProductFromShop(
      this.product
    );


    if (!added) {

      this.viewProduct();

    }


  }





  // ==============================
  // WISHLIST
  // ==============================

  toggleWishlist(): void {

    this.wishlistService.toggleWishlist(
      this.product
    );

  }



  isInWishlist(): boolean {

    return this.wishlistService.isInWishlist(
      this.product.id
    );

  }



}