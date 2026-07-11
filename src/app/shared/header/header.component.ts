import { Component, HostListener } from '@angular/core';
import { ProductService } from 'src/app/core/services/product-service/product.service';
import { Product } from 'src/app/core/models/product.model';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  constructor(private productService: ProductService) { }

  searchTerm = '';
  suggestions: Product[] = [];

  showCart = false;

  showSearch = false;


  onSearch() {

    this.productService.searchProducts(this.searchTerm);

    this.suggestions = this.productService.getSearchSuggestions(this.searchTerm);
    console.log(this.suggestions);

  }

  toggleSearch() {
    this.showSearch = !this.showSearch;
    console.log("search button clicked");

  }

  openCart() {
    this.showCart = true;
  }

}
