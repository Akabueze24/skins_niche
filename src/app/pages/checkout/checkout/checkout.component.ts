import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CartItem } from 'src/app/core/models/cart.model';
import { CartService } from 'src/app/core/services/cart-service/cart.service';
import { CheckoutService } from 'src/app/core/services/checkout-service/checkout.service';
import { ToastService } from 'src/app/core/services/toast-service/toast.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {


  promoOpen = false;

  cartItems: CartItem[] = [];

  checkoutForm!: FormGroup;


  constructor(
    private cartService: CartService,
    private checkoutService: CheckoutService,
    private fb: FormBuilder,
    private toastService: ToastService
  ) { }



  ngOnInit(): void {


    this.createCheckoutForm();



    this.cartService.cart$.subscribe(items => {

      this.cartItems = items;

    });



    const paymentControl = this.checkoutForm.get('paymentMethod');


    paymentControl?.valueChanges.subscribe(method => {

      this.updateCardValidators(method);

    });


    // Apply validators for default payment method
    this.updateCardValidators(paymentControl?.value);


  }




  private createCheckoutForm(): void {


    this.checkoutForm = this.fb.group({


      firstName: [
        '',
        [
          Validators.required,
          Validators.minLength(2),
          Validators.pattern(/^[A-Za-z\s'-]+$/)
        ]
      ],



      lastName: [
        '',
        [
          Validators.required,
          Validators.minLength(2),
          Validators.pattern(/^[A-Za-z\s'-]+$/)
        ]
      ],



      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],



      phone: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[0-9]+$/),
          Validators.minLength(10),
          Validators.maxLength(15)
        ]
      ],



      address: [
        '',
        [
          Validators.required,
          Validators.minLength(5)
        ]
      ],



      apartment: [
        ''
      ],



      city: [
        '',
        [
          Validators.required,
          Validators.minLength(2),
          Validators.pattern(/^[A-Za-z\s'-]+$/)
        ]
      ],



      postalCode: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(10)
        ]
      ],



      province: [
        '',
        Validators.required
      ],



      country: [
        '',
        Validators.required
      ],



      notes: [
        '',
        Validators.maxLength(500)
      ],



      paymentMethod: [
        'paystack',
        Validators.required
      ],



      // Card fields
      cardNumber: [
        ''
      ],

      expiryDate: [
        ''
      ],

      cvv: [
        ''
      ],

      cardName: [
        ''
      ]

    });


  }








  get subtotal(): number {

    return this.checkoutService.getSubtotal();

  }



  get shipping(): number {

    return this.checkoutService.getShipping();

  }



  get discount(): number {

    return this.checkoutService.getDiscount();

  }



  get total(): number {

    return this.checkoutService.getTotal();

  }





  togglePromo(): void {

    this.promoOpen = !this.promoOpen;

  }





  placeOrder(): void {



    console.log(this.checkoutForm.value);
    console.log(this.checkoutForm.valid);
    console.log(this.checkoutForm.errors);

    if (this.checkoutForm.invalid) {

      this.checkoutForm.markAllAsTouched();



      return;


    }else{
       this.toastService.showToast(
       'your order has been placed successfully'
      );
    }



    const order = {


      customer: this.checkoutForm.value,


      items: this.cartItems,


      subtotal: this.subtotal,


      shipping: this.shipping,


      discount: this.discount,


      total: this.total


    };



    console.log('ORDER:', order);


  }





  private updateCardValidators(method: string): void {


    console.log('Payment method:', method);
    const cardNumber = this.checkoutForm.get('cardNumber');

    const expiryDate = this.checkoutForm.get('expiryDate');

    const cvv = this.checkoutForm.get('cvv');

    const cardName = this.checkoutForm.get('cardName');




    if (method === 'card') {



      cardName?.setValidators([
        Validators.required,
        Validators.minLength(2),
        Validators.pattern(/^[A-Za-z\s'-]+$/)
      ]);



      expiryDate?.setValidators([

        Validators.required,

        Validators.pattern(/^(0[1-9]|1[0-2])\/([0-9]{2})$/)

      ]);



      cvv?.setValidators([

        Validators.required,

        Validators.pattern(/^[0-9]{3,4}$/)

      ]);



      cardName?.setValidators([

        Validators.required

      ]);



    }

    else {



      cardNumber?.clearValidators();

      expiryDate?.clearValidators();

      cvv?.clearValidators();

      cardName?.clearValidators();



    }





    cardNumber?.updateValueAndValidity();

    expiryDate?.updateValueAndValidity();

    cvv?.updateValueAndValidity();

    cardName?.updateValueAndValidity();



  }


}