import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { ProductService } from 'src/app/core/services/product-service/product.service';

import { Product } from 'src/app/core/models/product.model';
import { Category } from 'src/app/core/models/category.model';
import { Brand } from 'src/app/core/models/brand.model';
import { SortOption } from 'src/app/core/models/sort-option.model';
import { PriceRange } from 'src/app/core/models/priceRange.model';
import { Collection } from 'src/app/core/models/collection.model';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { delay } from 'rxjs/operators';


@Component({
  selector: 'app-shop',
  templateUrl: './shop.component.html',
  styleUrls: ['./shop.component.css']
})
export class ShopComponent implements OnInit {

  filterOpen = true;
  loading = true;

  products: Product[] = [];

  paginatedProducts: Product[] = [];

  pages: number[] = [];


  currentPage = 1;

  productsPerPage = 12;

  totalPages = 0;

  displayPages: (number | string)[] = [];


  startProduct = 0;

  endProduct = 0;

  selectedSort = '';


  private destroyRef = inject(DestroyRef);



  constructor(

    private productService: ProductService,

    private route: ActivatedRoute,

    private router: Router

  ) { }





  ngOnInit(): void {


    // Listen to products

    this.productService.products$

      .pipe(
        takeUntilDestroyed(this.destroyRef)
      )

      .subscribe(products => {


        this.products = products;


        // reset page when filtered products change
        if (this.products.length > 0 && this.currentPage > 1) {

          const maxPage = Math.ceil(
            this.products.length / this.productsPerPage
          );


          if (this.currentPage > maxPage) {

            this.currentPage = 1;

          }
        }


        this.updatePagination();

        this.loading = false


      });







    // Listen to URL changes

    this.route.queryParams

      .pipe(
        takeUntilDestroyed(this.destroyRef)
      )

      .subscribe(params => {



        this.currentPage = params['page']
          ? Number(params['page'])
          : 1;


        // remember selected sort
        this.selectedSort = params['sort'] || '';



        const price: PriceRange | undefined =

          params['minPrice'] || params['maxPrice']

            ? {

              min: params['minPrice']
                ? Number(params['minPrice'])
                : undefined,


              max: params['maxPrice']
                ? Number(params['maxPrice'])
                : undefined

            }

            : undefined;







        this.productService.updateFilters({


          search: params['search'] || '',



          category: params['category']
            ? params['category'] as Category
            : undefined,



          brand: params['brand']
            ? params['brand'] as Brand
            : undefined,



          collections: params['collections']
            ? [params['collections'] as Collection]
            : undefined,



          price,



          sort: params['sort']
            ? params['sort'] as SortOption
            : undefined


        });


      });


  }








  // ==========================
  // PAGINATION
  // ==========================


  private updatePagination(): void {


    this.totalPages = Math.ceil(
      this.products.length / this.productsPerPage
    );



    this.pages = Array.from(
      {
        length: this.totalPages
      },

      (_, index) => index + 1

    );




    const startIndex =
      (this.currentPage - 1) * this.productsPerPage;



    const endIndex =
      startIndex + this.productsPerPage;





    this.paginatedProducts =
      this.products.slice(
        startIndex,
        endIndex
      );




    this.startProduct =
      this.products.length
        ? startIndex + 1
        : 0;



    this.endProduct =
      startIndex + this.paginatedProducts.length;


    this.buildDisplayPages();


  }




  private buildDisplayPages(): void {

    this.displayPages = this.pages.slice(0, 5);

  }







  goToPage(page: number): void {


    this.router.navigate([], {

      queryParams: {

        page

      },

      queryParamsHandling: 'merge'


    });


  }








  nextPage(): void {


    if (this.currentPage < this.totalPages) {

      this.goToPage(
        this.currentPage + 1
      );

    }


  }








  previousPage(): void {


    if (this.currentPage > 1) {

      this.goToPage(
        this.currentPage - 1
      );

    }


  }









  // ==========================
  // SORT
  // ==========================


  selectSort(event: Event): void {


    const value =
      (event.target as HTMLSelectElement).value;



    if (!value) {

      return;

    }



    this.router.navigate([], {


      queryParams: {

        sort: value,

        page: 1

      },

      queryParamsHandling: 'merge'


    });


  }








  clearFilters(): void {

    this.selectedSort = '';

    this.router.navigate([
      '/shop'
    ]);

  }


  toggleFilter(): void {

  this.filterOpen = !this.filterOpen;

}


closeFilter(): void {

  this.filterOpen = false;

}


}