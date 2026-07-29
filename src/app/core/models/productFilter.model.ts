import { Brand } from "./brand.model";
import { Category } from "./category.model";
import { Collection } from "./collection.model";
import { PriceRange } from "./priceRange.model";
import { SortOption } from "./sort-option.model";

export interface ProductFilters {

    search?: string;

    category?: Category;

    brand?: Brand;

    price?: PriceRange;

    sort?: SortOption;
    collections?: Collection[]
}