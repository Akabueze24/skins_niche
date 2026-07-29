import { Component, OnInit, DestroyRef, inject } from '@angular/core';
import { CartService } from 'src/app/core/services/cart-service/cart.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { WishlistService } from 'src/app/core/services/wishlist-service/wishlist.service';
import { ToastService } from 'src/app/core/services/toast-service/toast.service';


@Component({
  selector: 'app-toast',
  templateUrl: './toast.component.html',
  styleUrls: ['./toast.component.css']
})
export class ToastComponent implements OnInit {


  message: string | null = null;


  private destroyRef = inject(DestroyRef);


  constructor(private toastService: ToastService) {}


  ngOnInit(): void {


    this.toastService.toast$
      .pipe(
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(message => {

        this.message = message;

      });


  }


}