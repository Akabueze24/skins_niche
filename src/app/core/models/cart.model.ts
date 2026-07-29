import { Product } from "./product.model";
import { ProductSize } from "./productSize.model";

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: ProductSize;
}