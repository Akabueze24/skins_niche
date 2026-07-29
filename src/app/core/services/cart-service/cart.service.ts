import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ToastService } from '../toast-service/toast.service';

import { CartItem } from '../../models/cart.model';
import { Product } from '../../models/product.model';
import { ProductSize } from '../../models/productSize.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private readonly STORAGE_KEY = 'cart';

  private cartItems: CartItem[] = [];

  private cartSubject = new BehaviorSubject<CartItem[]>([]);

  cart$ = this.cartSubject.asObservable();

  private showCartSubject = new BehaviorSubject<boolean>(false);

  showCart$ = this.showCartSubject.asObservable();

  

  constructor(private toastService: ToastService) {

    this.loadCart();

  }

  // ==========================
  // CART
  // ==========================

  addToCart(product: Product, selectedSize: ProductSize, quantity: number) {

    const existingItem = this.cartItems.find(item =>

      item.product.id === product.id &&
      item.selectedSize.label === selectedSize.label

    );

    if (existingItem) {

      const availableStock = selectedSize.stock;

      if (existingItem.quantity + quantity <= availableStock) {

        existingItem.quantity += quantity;

      } else {

        console.log('Not enough stock');

        return;

      }

    } else {

      this.cartItems.push({

        product,
        selectedSize,
        quantity

      });

    }

    this.updateCart();



    this.toastService.showToast(
      `${product.name} added to cart`
    );
    this.openCart();

  }

  // ==========================
  // SHOP PAGE ADD TO CART
  // ==========================

  addProductFromShop(product: Product): boolean {

    if (product.size.length > 1) {

      this.toastService.showToast(
        `Please select a size for ${product.name}`
      );

      return false;

    }


    this.addToCart(
      product,
      product.size[0],
      1
    );


    return true;

  }

  increaseQuantity(item: CartItem) {

    if (item.quantity < item.selectedSize.stock) {

      item.quantity++;

      this.updateCart();

    } else {

      console.log('Maximum stock reached');

    }

  }

  decreaseQuantity(item: CartItem) {

    if (item.quantity > 1) {

      item.quantity--;

    } else {

      this.removeItem(item);
      return;

    }

    this.updateCart();

  }

  removeItem(item: CartItem) {

    this.cartItems = this.cartItems.filter(cartItem =>

      !(

        cartItem.product.id === item.product.id &&
        cartItem.selectedSize.label === item.selectedSize.label

      )

    );

    this.updateCart();
    this.toastService.showToast(
      `${item.product.name} removed from cart`
    );

  }

  clearCart() {

    this.cartItems = [];

    this.updateCart();

  }

  // ==========================
  // CALCULATIONS
  // ==========================

  getTotalItems(): number {

    return this.cartItems.reduce((total, item) =>

      total + item.quantity

      , 0);

  }

  getSubtotal(): number {

    return this.cartItems.reduce((total, item) =>

      total + (item.product.price * item.quantity)

      , 0);

  }

  // ==========================
  // LOCAL STORAGE
  // ==========================

  private saveCart() {

    localStorage.setItem(

      this.STORAGE_KEY,

      JSON.stringify(this.cartItems)

    );

  }

  private loadCart() {

    const storedCart = localStorage.getItem(this.STORAGE_KEY);

    if (storedCart) {

      this.cartItems = JSON.parse(storedCart);

      this.cartSubject.next(this.cartItems);

    }

  }

  private updateCart() {

    this.saveCart();

    this.cartSubject.next(this.cartItems);

  }

  // ==========================
  // SIDEBAR
  // ==========================

  openCart() {

    this.showCartSubject.next(true);

    document.body.style.overflow = 'hidden';
  }

  closeCart() {

    this.showCartSubject.next(false);

    document.body.style.overflow = 'auto';

  }

  toggleCart() {

    this.showCartSubject.next(

      !this.showCartSubject.value

    );

  }



}