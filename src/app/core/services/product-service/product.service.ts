import { Injectable } from '@angular/core';
import { Product } from '../../models/product.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private products: Product[] = [
    {
      id: 1,
      name: 'CeraVe Hydrating Cleanser',
      slug: 'cerave-hydrating-cleanser',
      brand: 'cerave',
      category: 'care',
      price: 18500,
      oldPrice: 21000,
      discountPercentage: 12,
      images: [
        'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg',
        'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg',
        'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg'
      ],
      description: 'A gentle daily cleanser that removes dirt, makeup, and excess oil without disrupting the skin barrier.',
      ingredients: 'Ceramides, Hyaluronic Acid, Glycerin',
      howToUse: 'Massage onto wet skin and rinse thoroughly.',
      size: [
        { label: '236ml', stock: 18 },
        { label: '473ml', stock: 9 }
      ],
      rating: 4.8,
      reviewCount: 342,
      featured: true,
      newArrival: false,
      bestSeller: true,
      active: true
    },

    {
      id: 2,
      name: 'The Ordinary Niacinamide 10% + Zinc 1%',
      slug: 'the-ordinary-niacinamide-10-zinc-1',
      brand: 'the-ordinary',
      category: 'care',
      price: 12000,
      images: [
        'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg',
        'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg',
        'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg'
      ],
      description: 'A high-strength vitamin and mineral serum formulated to reduce blemishes and balance oil.',
      ingredients: 'Niacinamide, Zinc PCA',
      howToUse: 'Apply a few drops morning and evening before moisturizer.',
      size: [
        { label: '30ml', stock: 30 },
        { label: '60ml', stock: 14 }
      ],
      rating: 4.7,
      reviewCount: 587,
      featured: true,
      newArrival: true,
      bestSeller: true,
      active: true
    },

    {
      id: 3,
      name: 'COSRX Advanced Snail 96 Mucin Essence',
      slug: 'cosrx-advanced-snail-96-mucin-essence',
      brand: 'cosrx',
      category: 'skin-exclusive',
      price: 22000,
      oldPrice: 24500,
      discountPercentage: 10,
      images: [
        'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg',
        'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg',
        'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg'
      ],
      description: 'Hydrating essence that helps repair and soothe dry, irritated skin.',
      ingredients: '96% Snail Secretion Filtrate',
      howToUse: 'Apply after toner and gently pat into the skin.',
      size: [
        { label: '100ml', stock: 22 }
      ],
      rating: 4.9,
      reviewCount: 824,
      featured: true,
      newArrival: false,
      bestSeller: true,
      active: true
    },

    {
      id: 4,
      name: 'Beauty of Joseon Relief Sun SPF50+',
      slug: 'beauty-of-joseon-relief-sun-spf50',
      brand: 'beauty-of-joseon',
      category: 'care',
      price: 17000,
      images: [
        'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg',
        'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg',
        'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg'
      ],
      description: 'Lightweight sunscreen with rice extract and probiotics for daily UV protection.',
      ingredients: 'Rice Extract, Probiotics',
      howToUse: 'Apply generously as the last step of your morning skincare routine.',
      size: [
        { label: '50ml', stock: 35 }
      ],
      rating: 4.9,
      reviewCount: 465,
      featured: true,
      newArrival: true,
      bestSeller: false,
      active: true
    },

    {
      id: 5,
      name: 'Dior Sauvage Eau de Parfum',
      slug: 'dior-sauvage-eau-de-parfum',
      brand: 'dior',
      category: 'fragrance',
      price: 98000,
      images: [
        'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg',
        'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg',
        'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg'
      ],
      description: 'A fresh and powerful fragrance with bergamot, lavender, and amber woods.',
      howToUse: 'Spray lightly onto pulse points.',
      size: [
        { label: '60ml', stock: 12 },
        { label: '100ml', stock: 6 },
        { label: '200ml', stock: 2 }
      ],
      rating: 4.8,
      reviewCount: 510,
      featured: false,
      newArrival: false,
      bestSeller: true,
      active: true
    },

    {
      id: 6,
      name: 'Chanel Coco Mademoiselle',
      slug: 'chanel-coco-mademoiselle',
      brand: 'chanel',
      category: 'fragrance',
      price: 125000,
      images: [
        'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg',
        'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg',
        'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg'
      ],
      description: 'A sophisticated floral fragrance with notes of orange, rose, and patchouli.',
      howToUse: 'Spray onto pulse points.',
      size: [
        { label: '50ml', stock: 8 },
        { label: '100ml', stock: 4 }
      ],
      rating: 4.9,
      reviewCount: 378,
      featured: true,
      newArrival: false,
      bestSeller: true,
      active: true
    },

    {
      id: 7,
      name: 'Fenty Beauty Pro Filt’r Soft Matte Foundation',
      slug: 'fenty-beauty-pro-filtr-soft-matte-foundation',
      brand: 'fenty-beauty',
      category: 'make-up',
      price: 29500,
      images: [
        'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg',
        'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg',
        'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg'
      ],
      description: 'Long-wearing matte foundation with buildable medium to full coverage.',
      howToUse: 'Apply with a brush, sponge, or fingertips.',
      size: [
        { label: '30ml', stock: 28 }
      ],
      rating: 4.7,
      reviewCount: 296,
      featured: true,
      newArrival: false,
      bestSeller: true,
      active: true
    },

    {
      id: 8,
      name: 'Olaplex No.3 Hair Perfector',
      slug: 'olaplex-no3-hair-perfector',
      brand: 'olaplex',
      category: 'hair-care',
      price: 32000,
      oldPrice: 35000,
      discountPercentage: 9,
      images: [
        'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg',
        'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg',
        'https://res.cloudinary.com/dsao6ghfo/image/upload/v1783621073/cerave-hydrating-cleanser-normal-to-dry-skin-236ml_1_1_wgevii.jpg'
      ],
      description: 'Professional-strength hair treatment that repairs and strengthens damaged hair.',
      howToUse: 'Apply before shampooing and leave on for at least 10 minutes.',
      size: [
        { label: '100ml', stock: 15 },
        { label: '250ml', stock: 5 }
      ],
      rating: 4.8,
      reviewCount: 411,
      featured: false,
      newArrival: true,
      bestSeller: true,
      active: true
    }
  ];
  private productsSubject = new BehaviorSubject<Product[]>(this.products);

  products$ = this.productsSubject.asObservable();

  constructor() { }

  // get all products
  getProducts(): Product[] {
    return this.products;

  }

  // get product by slug(product view)
  getProductBySlug(slug: string): Product | undefined {
    return this.products.find(product => product.slug === slug)
  }

  searchProducts(searchTerm: string) {

    const term = searchTerm.toLowerCase();

    const filteredProducts = this.products.filter(product =>
      product.name.toLowerCase().includes(term) ||
      product.brand.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term)
    );

    this.productsSubject.next(filteredProducts);
  }

  getSearchSuggestions(searchTerm: string): Product[] {

    const term = searchTerm.toLowerCase();

    return this.products.filter(product =>
      product.name.toLowerCase().includes(term) ||
      product.brand.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term)
    );

  }
}
