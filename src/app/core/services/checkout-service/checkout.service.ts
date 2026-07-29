import { Injectable } from '@angular/core';
import { CartService } from '../cart-service/cart.service';

@Injectable({
  providedIn: 'root'
})
export class CheckoutService {

  constructor(private cartService: CartService) { }

  private shippingFee = 150;
  private discount = 0;


  getSubtotal(): number {
    return this.cartService.getSubtotal();
  }


  getShipping(): number {

    if (this.getSubtotal() >= 1000) {
      return 0;
    }

    return this.shippingFee;

  }


  getDiscount(): number {
    return this.discount;
  }



  getTotal(): number {

    return this.getSubtotal()
      + this.getShipping()
      - this.getDiscount();

  }
}
