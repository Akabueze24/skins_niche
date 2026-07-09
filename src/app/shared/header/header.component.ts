import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {

  showCart = false;

  showSearch = false;

  toggleSearch() {
    this.showSearch = !this.showSearch;
    console.log("search button clicked");
    
  }

  openCart() {
    this.showCart = true;
  }

}
