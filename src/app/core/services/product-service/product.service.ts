import { Injectable } from '@angular/core';
import { PRODUCTS } from '../../data/products';
import { Product } from '../../models/product.model';
import { BehaviorSubject } from 'rxjs';

import { Category } from '../../models/category.model';
import { Brand } from '../../models/brand.model';
import { ProductFilters } from '../../models/productFilter.model';
import { PriceRange } from '../../models/priceRange.model';
import { SortOption } from '../../models/sort-option.model';
import { Collection } from '../../models/collection.model';


@Injectable({
  providedIn: 'root'
})
export class ProductService {


  private products = PRODUCTS;



  // ==============================
  // PRODUCT STREAM
  // ==============================

  private productsSubject = new BehaviorSubject<Product[]>(this.products);

  products$ = this.productsSubject.asObservable();




  // ==============================
  // ACTIVE FILTERS
  // ==============================

  private currentFilters: ProductFilters = {

    search: ''

  };



  // ==============================
  // FILTER STREAM
  // ==============================

  private filtersSubject = new BehaviorSubject<ProductFilters>(
    this.currentFilters
  );


  filters$ = this.filtersSubject.asObservable();




  // ==============================
  // UPDATE FILTERS
  // ==============================

  updateFilters(filters: Partial<ProductFilters>) {


    this.currentFilters = {

      ...this.currentFilters,

      ...filters

    };
    this.filtersSubject.next(this.currentFilters);

    this.applyFilters();

  }





  // ==============================
  // GET FILTERS
  // ==============================

  getFilters(): ProductFilters {

    return this.currentFilters;

  }





  // ==============================
  // GET PRODUCTS
  // ==============================

  getProducts(): Product[] {

    return this.products;

  }





  // ==============================
  // SINGLE PRODUCT
  // ==============================

  getProductBySlug(slug: string): Product | undefined {

    return this.products.find(product =>

      product.slug === slug

    );

  }





  // ==============================
  // SEARCH
  // ==============================

  searchProducts(search: string) {

    this.updateFilters({

      search: search.toLowerCase().trim()

    });

  }





  // ==============================
  // SEARCH SUGGESTIONS
  // ==============================

  getSearchSuggestions(search: string): Product[] {


    const term = search.toLowerCase().trim();


    return this.products.filter(product =>


      product.name.toLowerCase().includes(term) ||

      product.brand.toLowerCase().includes(term) ||

      product.category.toLowerCase().includes(term)


    );

  }





  // ==============================
  // FILTER METHODS
  // ==============================

  filterByCategory(category: Category) {

    this.updateFilters({

      category

    });

  }




  filterByBrand(brand: Brand) {

    this.updateFilters({

      brand

    });

  }




  filterByPrice(price: PriceRange) {

    this.updateFilters({

      price

    });

  }




  filterByCollection(collection: Collection) {

    this.updateFilters({

      collections: [collection]

    });

  }




  filterBySort(sort: SortOption) {

    this.updateFilters({

      sort

    });

  }





  // ==============================
  // GET ALL BRANDS
  // ==============================

  getAvailableBrands(): Brand[] {

    let filteredProducts = [...this.products];


    const { category, collections } = this.currentFilters;


    if (category) {

      filteredProducts = filteredProducts.filter(product =>
        product.category === category
      );

    }


    if (collections && collections.length > 0) {

      filteredProducts = filteredProducts.filter(product =>
        collections.some(collection =>
          product.collections?.includes(collection)
        )
      );

    }


    const brands = filteredProducts.map(product =>
      product.brand
    );


    return [...new Set(brands)];

  }



  // ==============================
  // GET ALL CATEGORIES
  // ==============================

  getAvailableCategories(): Category[] {


    let filteredProducts = [...this.products];


    const { collections } = this.currentFilters;


    if (collections && collections.length > 0) {

      filteredProducts = filteredProducts.filter(product =>

        collections.some(collection =>

          product.collections?.includes(collection)

        )

      );

    }



    const categories = filteredProducts.map(product =>

      product.category

    );



    return [...new Set(categories)];

  }




  // ==============================
  // GET ALL COLLECTIONS
  // ==============================

  getAvailableCollections(): Collection[] {


    const collections = this.products.flatMap(product =>

      product.collections ?? []

    );


    return [...new Set(collections)];

  }





  // ==============================
  // FILTER ENGINE
  // ==============================

  private applyFilters() {


    let filteredProducts = [...this.products];



    const {

      search,

      category,

      brand,

      price,

      sort,

      collections


    } = this.currentFilters;






    // SEARCH

    if (search) {


      const term = search.toLowerCase();


      filteredProducts = filteredProducts.filter(product =>


        product.name.toLowerCase().includes(term) ||

        product.brand.toLowerCase().includes(term) ||

        product.category.toLowerCase().includes(term)


      );


    }







    // CATEGORY

    if (category) {


      filteredProducts = filteredProducts.filter(product =>


        product.category === category


      );


    }







    // BRAND

    if (brand) {


      filteredProducts = filteredProducts.filter(product =>


        product.brand === brand


      );


    }







    // COLLECTION

    // COLLECTION

    if (collections && collections.length > 0) {

      filteredProducts = filteredProducts.filter(product =>

        collections.some(collection =>

          product.collections?.includes(collection)

        )

      );

    }







    // PRICE

    if (price) {


      filteredProducts = filteredProducts.filter(product => {


        if (price.min !== undefined && product.price < price.min) {

          return false;

        }



        if (price.max !== undefined && product.price > price.max) {

          return false;

        }



        return true;


      });


    }







    // SORT

    if (sort) {


      switch (sort) {


        case 'newest':

          filteredProducts.sort((a, b) =>

            b.id - a.id

          );

          break;



        case 'price-low':

          filteredProducts.sort((a, b) =>

            a.price - b.price

          );

          break;



        case 'price-high':

          filteredProducts.sort((a, b) =>

            b.price - a.price

          );

          break;



        case 'name-a-z':

          filteredProducts.sort((a, b) =>

            a.name.localeCompare(b.name)

          );

          break;



        case 'name-z-a':

          filteredProducts.sort((a, b) =>

            b.name.localeCompare(a.name)

          );

          break;


      }

    }







    this.productsSubject.next(filteredProducts);


  }








  // ==============================
  // REMOVE FILTER
  // ==============================

  removeFilter(filter: keyof ProductFilters) {


    this.currentFilters = {


      ...this.currentFilters,


      [filter]: undefined


    };

    this.filtersSubject.next(this.currentFilters)

    this.applyFilters();


  }







  // ==============================
  // CLEAR ALL FILTERS
  // ==============================

  clearFilters() {


    this.currentFilters = {

      search: ''

    };

    this.filtersSubject.next(this.currentFilters)

    this.applyFilters();


  }


}