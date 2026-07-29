import { AfterViewInit, Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Product } from 'src/app/core/models/product.model';

declare var $: any;

@Component({
  selector: 'app-product-gallery',
  templateUrl: './product-gallery.component.html',
  styleUrls: ['./product-gallery.component.css']
})
export class ProductGalleryComponent implements AfterViewInit, OnChanges {

  @Input() product?: Product;

  selectedImageIndex = 0;

  private sliderInitialized = false;


  ngAfterViewInit(): void {

    this.initializeSlider();

  }


  ngOnChanges(changes: SimpleChanges): void {

    if (changes['product'] && this.product) {

      this.selectedImageIndex = 0;

      setTimeout(() => {

        this.initializeSlider();

      });

    }

  }


  private initializeSlider(): void {

    const slider = $('#main-product-slider');


    if (!slider.length) {
      return;
    }


    // destroy old carousel if it already exists
    if (slider.hasClass('owl-loaded')) {

      slider.trigger('destroy.owl.carousel');

      slider.removeClass('owl-loaded');

      slider.find('.owl-stage-outer')
        .children()
        .unwrap();

    }


    slider.owlCarousel({

      items: 1,
      loop: false,
      margin: 20,
      nav: true,
      dots: false,
      autoplay: false,
      smartSpeed: 500

    });


    slider.off('changed.owl.carousel');


    slider.on('changed.owl.carousel', (event: any) => {

      this.selectedImageIndex =
        event.item.index;

    });


    this.sliderInitialized = true;

  }



  selectImage(index: number): void {

    this.selectedImageIndex = index;


    $('#main-product-slider')
      .trigger('to.owl.carousel', [index, 300]);

  }

}