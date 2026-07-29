import { Component, OnInit } from '@angular/core';
import { CartItem } from 'src/app/core/models/cart.model';
import { CartService } from 'src/app/core/services/cart-service/cart.service';
import { DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';


@Component({
  selector: 'app-cart-side-bar',
  templateUrl: './cart-side-bar.component.html',
  styleUrls: ['./cart-side-bar.component.css']
})
export class CartSideBarComponent implements OnInit {
  private destroyRef = inject(DestroyRef);

  showCart = false;

  cartItems: CartItem[] = [];

  constructor(private cartService: CartService, private router: Router) { }

  ngOnInit(): void {
    this.cartService.cart$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(items => {
        this.cartItems = items;
      });

    this.cartService.showCart$
      .pipe(
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(show => {

        this.showCart = show;

      });
  }

  increaseQuantity(item: CartItem) {

    this.cartService.increaseQuantity(item);

  }

  decreaseQuantity(item: CartItem) {

    this.cartService.decreaseQuantity(item);

  }

  removeItem(item: CartItem) {
    this.cartService.removeItem(item);
  }

  get totalItems(): number {

    return this.cartService.getTotalItems();

  }

  get subtotal(): number {

    return this.cartService.getSubtotal();

  }

  goToCheckout() {

    this.closeCart();

    this.router.navigate(['/auth']);

  }

  closeCart() {
    this.cartService.closeCart();
  }

}
