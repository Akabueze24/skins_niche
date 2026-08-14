import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { Product } from 'src/app/core/models/product.model';
import { ProductSize } from 'src/app/core/models/productSize.model';

import { CartService } from 'src/app/core/services/cart-service/cart.service';
import { ProductService } from 'src/app/core/services/product-service/product.service';
import { WishlistService } from 'src/app/core/services/wishlist-service/wishlist.service';

@Component({
  selector: 'app-productview',
  templateUrl: './productview.component.html',
  styleUrls: ['./productview.component.css']
})
export class ProductviewComponent implements OnInit {

  product?: Product;
  featuredProduct: Product[] = [];

  selectedSize?: ProductSize;

  quantity = 1;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private cartService: CartService,
    private wishlistService: WishlistService
  ) { }

  // ===================================================
  // LIFECYCLE
  // ===================================================

  ngOnInit(): void {

    const products = this.productService.getProducts();

    this.featuredProduct = products.filter(product =>
      product.collections?.includes('featured')
    );

    this.route.paramMap.subscribe(params => {

      const slug = params.get('slug');

      if (slug) {
        this.loadProduct(slug);
      }

    });

  }

  // ===================================================
  // PRODUCT
  // ===================================================

  private loadProduct(slug: string): void {

    this.product = this.productService.getProductBySlug(slug);

    if (!this.product) {
      return;
    }

    this.quantity = 1;

    this.selectedSize =
      this.product.size.length > 0
        ? this.product.size[0]
        : undefined;

  }

  // ===================================================
  // SIZE
  // ===================================================

  selectSize(size: ProductSize): void {

    this.selectedSize = size;

  }

  // ===================================================
  // QUANTITY
  // ===================================================

  increaseQuantity(): void {

    this.quantity++;

  }

  decreaseQuantity(): void {

    if (this.quantity > 1) {
      this.quantity--;
    }

  }

  // ===================================================
  // CART
  // ===================================================

  addToCart(): void {

    if (!this.product || !this.selectedSize) {
      return;
    }

    this.cartService.addToCart(
      this.product,
      this.selectedSize,
      this.quantity
    );

  }

  // ===================================================
  // WISHLIST
  // ===================================================

  toggleWishlist(product: Product): void {

    this.wishlistService.toggleWishlist(product);

  }

  isInWishlist(productId: number): boolean {

    return this.wishlistService.isInWishlist(productId);

  }

}