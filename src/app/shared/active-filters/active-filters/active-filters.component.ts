import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { ProductService } from 'src/app/core/services/product-service/product.service';

import { ProductFilters } from 'src/app/core/models/productFilter.model';
import { PriceRange } from 'src/app/core/models/priceRange.model';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { formatLabel } from 'src/app/core/helpers/format-label.model';



@Component({
  selector: 'app-active-filters',
  templateUrl: './active-filters.component.html',
  styleUrls: ['./active-filters.component.css']
})
export class ActiveFiltersComponent implements OnInit {


  filters!: ProductFilters;


  private destroyRef = inject(DestroyRef);



  constructor(

    private productService: ProductService,

    private router: Router,

    private route: ActivatedRoute

  ) {}





  ngOnInit(): void {


    this.productService.filters$

      .pipe(
        takeUntilDestroyed(this.destroyRef)
      )

      .subscribe(filters => {

        this.filters = filters;

      });


  }








  formatLabel(value:string): string {

    return formatLabel(value);

  }






  formatPrice(price: PriceRange): string {


    if(price.min !== undefined && price.max !== undefined){

      return `R${price.min} - R${price.max}`;

    }


    if(price.min !== undefined){

      return `Above R${price.min}`;

    }


    if(price.max !== undefined){

      return `Under R${price.max}`;

    }


    return 'Price';

  }








  removeFilter(filter: keyof ProductFilters): void {


    const queryParams:any = {};


    switch(filter){


      case 'category':

        queryParams.category = null;

        break;



      case 'brand':

        queryParams.brand = null;

        break;



      case 'price':

        queryParams.minPrice = null;

        queryParams.maxPrice = null;

        break;



      case 'collections':

        queryParams.collections = null;

        break;


    }



    queryParams.page = 1;



    this.router.navigate([], {


      queryParams,


      queryParamsHandling:'merge'


    });


  }









  clearAll(): void {


    this.router.navigate([

      '/shop'

    ]);


  }



}