import { Component, OnInit } from '@angular/core';
import { WishlistService } from 'src/app/core/services/wishlist-service/wishlist.service';
import { Product } from 'src/app/core/models/product.model';
import { CartService } from 'src/app/core/services/cart-service/cart.service';
import { Router } from '@angular/router';
import { ProductService } from 'src/app/core/services/product-service/product.service';


@Component({
  selector: 'app-wishlist',
  templateUrl: './wishlist.component.html',
  styleUrls: ['./wishlist.component.css'],
})
export class WishlistComponent implements OnInit {

  newArrivals: Product[] = [];
  wishlistProducts: Product[] = [];


  constructor(
    private wishlistService: WishlistService,
    private cartService: CartService,
    private router: Router,
    private productService: ProductService
  ) { }



  ngOnInit(): void {


    this.wishlistService.wishlist$
      .subscribe(products => {

        this.wishlistProducts = products;

      });

       const products = this.productService.getProducts();


    this.newArrivals = products.filter(product =>
      product.collections?.includes('new-arrivals')
    );


  }



  // Add product to cart
  addToCart(product: Product) {

    const added = this.cartService.addProductFromShop(product);


    if (!added) {

      this.router.navigate([
        '/product-view',
        product.slug
      ]);

    }

  }



  // Remove product from wishlist
  removeFromWishlist(productId: number): void {

    this.wishlistService.removeFromWishlist(productId);

  }


}