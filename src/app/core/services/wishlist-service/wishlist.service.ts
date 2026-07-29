import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../../models/product.model';
import { ToastService } from '../toast-service/toast.service';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {

  private storageKey = 'skins_wishlist';

  private wishlist: Product[] = this.loadWishlist();

  private wishlistSubject = new BehaviorSubject<Product[]>(this.wishlist);

  wishlist$ = this.wishlistSubject.asObservable();






  constructor(private toastService: ToastService) { }


  // Load wishlist from local storage
  private loadWishlist(): Product[] {

    const savedWishlist = localStorage.getItem(this.storageKey);

    return savedWishlist
      ? JSON.parse(savedWishlist)
      : [];

  }


  // Save wishlist to local storage
  private saveWishlist(): void {

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(this.wishlist)
    );

  }


  // Add product
  addToWishlist(product: Product): void {

    const exists = this.isInWishlist(product.id);


    if (exists) {

      this.toastService.showToast(
        `${product.name} is already in your wishlist`
      );

      return;
    }


    this.wishlist = [
      ...this.wishlist,
      product
    ];


    this.saveWishlist();

    this.wishlistSubject.next(this.wishlist);

    this.toastService.showToast(
      `${product.name} added to wishlist`
    );

  }



  // Remove product
  removeFromWishlist(productId: number): void {

    const product = this.wishlist.find(
      item => item.id === productId
    );


    this.wishlist = this.wishlist.filter(
      item => item.id !== productId
    );


    this.saveWishlist();

    this.wishlistSubject.next(this.wishlist);


    if (product) {

      this.toastService.showToast(
        `${product.name} removed from wishlist`
      );

    }

  }



  // Check if product exists
  isInWishlist(productId: number): boolean {

    return this.wishlist.some(
      product => product.id === productId
    );

  }



  // Add/remove product
  toggleWishlist(product: Product): void {


    if (this.isInWishlist(product.id)) {

      this.removeFromWishlist(product.id);

    } else {

      this.addToWishlist(product);

    }

  }



  // Get current wishlist
  getWishlistProducts(): Product[] {

    return [...this.wishlist];

  }



  // Clear wishlist
  clearWishlist(): void {

    this.wishlist = [];

    this.saveWishlist();

    this.wishlistSubject.next(this.wishlist);


    this.toastService.showToast(
      'Wishlist cleared'
    );

  }



  // Count wishlist items
  getWishlistCount(): number {

    return this.wishlist.length;

  }


 

}