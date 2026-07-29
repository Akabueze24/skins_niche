import { AfterViewInit, Component, ElementRef, Input, OnChanges, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from 'src/app/core/models/product.model';
import { CartService } from 'src/app/core/services/cart-service/cart.service';
import { WishlistService } from 'src/app/core/services/wishlist-service/wishlist.service';
declare var $: any
@Component({
  selector: 'app-sliders',
  templateUrl: './sliders.component.html',
  styleUrls: ['./sliders.component.css']
})
export class SlidersComponent implements AfterViewInit {
  @Input() products: Product[] = [];
  @ViewChild('slider') slider!: ElementRef;


  constructor(private wishlistService: WishlistService, private cartService: CartService, private router: Router) {
    console.log('Slider component created');
  }



  addToCart(product: Product) {

    const added = this.cartService.addProductFromShop(product);


    if (!added) {

      this.router.navigate([
        '/product-view',
        product.slug
      ]);

    }

  }

  toggleWishlist(product: Product): void {

    this.wishlistService.toggleWishlist(product);

  }

  isInWishlist(productId: number): boolean {

    return this.wishlistService.isInWishlist(productId);

  }

 ngAfterViewInit(): void {
    setTimeout(() => {

      $('#main-product-slider').owlCarousel({
        items: 1,
        loop: true,
        margin: 20,
        nav: true,
        dots: false,

        autoplay: true,
        autoplayTimeout: 3000,
        autoplayHoverPause: true,
        smartSpeed: 800,
      });




       $('.owl-carousel').owlCarousel({

        loop: true,
        margin:20,
        nav:true,
        dots:false,

        autoplay:true,
        autoplayTimeout:3000,
        autoplayHoverPause:true,
        smartSpeed:800,


        responsive:{

          0:{
            items:1
          },

          600:{
            items:2
          },

          1000:{
            items:4
          }

        }


      });
    });
  }

}