import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { ProductService } from 'src/app/core/services/product-service/product.service';

import { Brand } from 'src/app/core/models/brand.model';
import { Category } from 'src/app/core/models/category.model';
import { PriceRange } from 'src/app/core/models/priceRange.model';
import { Collection } from 'src/app/core/models/collection.model';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { formatLabel } from 'src/app/core/helpers/format-label.model';

import { Output, EventEmitter } from '@angular/core';


@Component({
  selector: 'app-product-filter-sidebar',
  templateUrl: './product-filter-sidebar.component.html',
  styleUrls: ['./product-filter-sidebar.component.css']
})
export class ProductFilterSidebarComponent implements OnInit {

  @Output() filterSelected = new EventEmitter<void>();


  private destroyRef = inject(DestroyRef);



  brands: Brand[] = [];

  categories: Category[] = [];

  collections: Collection[] = [];



  brandOpen = false;

  categoryOpen = false;

  priceOpen = false;

  collectionOpen = false;




  prices: PriceRange[] = [

    {
      min: 0,
      max: 50
    },

    {
      min: 50,
      max: 100
    },

    {
      min: 100,
      max: 200
    },

    {
      min: 200
    }

  ];





  constructor(

    private productService: ProductService,

    private router: Router

  ) { }




  filters = this.productService.getFilters();

  ngOnInit(): void {


    this.productService.products$

      .pipe(
        takeUntilDestroyed(this.destroyRef)
      )

      .subscribe(() => {


        this.brands =
          this.productService.getAvailableBrands();


        this.categories =
          this.productService.getAvailableCategories();


        this.collections =
          this.productService.getAvailableCollections();


      });


    this.productService.filters$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(filters => {

        this.filters = filters;

      })

  }








  // ==========================
  // TOGGLE FILTERS
  // ==========================


  toggleBrand(): void {

    this.brandOpen = !this.brandOpen;

  }



  toggleCategory(): void {

    this.categoryOpen = !this.categoryOpen;

  }



  toggleCollection(): void {

    this.collectionOpen = !this.collectionOpen;

  }



  togglePrice(): void {

    this.priceOpen = !this.priceOpen;

  }








  // ==========================
  // FILTER ACTIONS
  // ==========================


  selectBrand(brand: Brand): void {
    this.filterSelected.emit();

    this.router.navigate([], {

      queryParams: {

        brand,

        page: 1

      },

      queryParamsHandling: 'merge'

    });


  }






  selectCategory(category: Category): void {

    this.filterSelected.emit();

    this.router.navigate([], {

      queryParams: {

        category,

        page: 1

      },

      queryParamsHandling: 'merge'

    });


  }






  selectCollection(collection: Collection): void {

    this.filterSelected.emit();

    this.router.navigate([], {

      queryParams: {

        collections: collection,

        page: 1

      },

      queryParamsHandling: 'merge'

    });


  }







  selectPrice(price: PriceRange): void {

    this.filterSelected.emit();

    this.router.navigate([], {

      queryParams: {

        minPrice: price.min,

        maxPrice: price.max,

        page: 1

      },

      queryParamsHandling: 'merge'

    });


  }







  formatLabel(value: string): string {

    return formatLabel(value);

  }








  clearFilters(): void {


    this.router.navigate([

      '/shop'

    ]);


  }


}