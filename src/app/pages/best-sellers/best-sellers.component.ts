import { Component } from '@angular/core';

@Component({
  selector: 'app-best-sellers',
  templateUrl: './best-sellers.component.html',
  styleUrls: ['./best-sellers.component.css']
})
export class BestSellersComponent {
  
  brandOpen = false;
  priceOpen = false;

  toggleBrand() {
    this.brandOpen = !this.brandOpen;
  }

  togglePrice() {
    this.priceOpen = !this.priceOpen;
  }

}
