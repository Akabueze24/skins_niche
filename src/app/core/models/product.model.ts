import { Category } from "./category.model";
import { Brand } from "./brand.model";
import { ProductSize } from "./productSize.model";
import { Collection } from "./collection.model";


export interface Product {
    id: number;

    name: string;
    slug: string;

    brand: Brand;

    category: Category,
    price: number;
    oldPrice?: number;
    discountPercentage?: number;

    images: string[];

    description: string;
    ingredients?: string;
    howToUse?: string;

    size: ProductSize[];

    rating: number;
    reviewCount: number;

    collections: Collection[];

    active: boolean;
}