import { Component } from '@angular/core';

@Component({
  selector: 'app-cart-side-bar',
  templateUrl: './cart-side-bar.component.html',
  styleUrls: ['./cart-side-bar.component.css']
})
export class CartSideBarComponent {

  showCart = false;


  closeCart() {
    console.log('clicked');
    
    this.showCart = true;
  }

}
