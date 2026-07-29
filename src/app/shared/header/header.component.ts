import { Component, HostListener, OnInit } from '@angular/core';
import { ProductService } from 'src/app/core/services/product-service/product.service';
import { Product } from 'src/app/core/models/product.model';
import { Router } from '@angular/router';
import { CartService } from 'src/app/core/services/cart-service/cart.service';
import { WishlistService } from 'src/app/core/services/wishlist-service/wishlist.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  constructor(private productService: ProductService, private router: Router, private cartService: CartService, private wishlistService: WishlistService) { }

  product: Product[] = []
  searchTerm = '';
  suggestions: Product[] = [];
  cartCount = 0;
  wishlistCount = 0;

  showSearch = false;


  ngOnInit(): void {

    this.cartService.cart$
      .subscribe(cart => {

        this.cartCount = cart.reduce((total, item) => {

          return total + item.quantity;

        }, 0);

      });
    this.wishlistService.wishlist$
      .subscribe(wishlist => {

        this.wishlistCount = wishlist.length;

      });

  }



  onSearchInput() {

    this.suggestions =
      this.productService.getSearchSuggestions(this.searchTerm);


    console.log(this.suggestions);

  }

  selectSuggestion(product: Product) {

    this.searchTerm = product.name;

    this.showSearch = false;

    this.suggestions = [];

    this.router.navigate(['/shop'], {
      queryParams: {
        search: product.name
      }
    });

  }

  searchProducts() {

    if (!this.searchTerm.trim()) {
      return;
    }


    this.showSearch = false;

    this.suggestions = [];


    this.router.navigate(['/shop'], {
      queryParams: {
        search: this.searchTerm
      }
    });

  }

  toggleSearch() {
    this.showSearch = !this.showSearch;
    console.log("search button clicked");

  }

  navigateToCategory(category: any) {
    this.router.navigate([`/shop/${category}`])
  }

  openCart() {
    this.cartService.openCart();
  }


}
