import { Component } from '@angular/core';
import { Product } from 'src/app/core/models/product.model';
import { ProductService } from 'src/app/core/services/product-service/product.service';

@Component({
  selector: 'app-new-in',
  templateUrl: './new-in.component.html',
  styleUrls: ['./new-in.component.css']
})
export class NewInComponent {
 products: Product[] = [];
  brandOpen = false;
  priceOpen = false;
  categoryOpen = false

  toggleBrand() {
    this.brandOpen = !this.brandOpen;
  }

  toggleCatergory() {
    this.categoryOpen = !this.categoryOpen
  }

  togglePrice() {
    this.priceOpen = !this.priceOpen;
  }

  constructor(private productService: ProductService) { }

  ngOnInit(): void {

   

  }
}
