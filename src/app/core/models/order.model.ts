import { CartItem } from "./cart.model";
import { Customer } from "./customer.model";
import { OrderStatus } from "./order-status.model";
import { ShippingAddress } from "./shipping-address.model";

export interface Order {

  id: string;

  customer: Customer;

  shippingAddress: ShippingAddress;

  items: CartItem[];

  paymentMethod: PaymentMethodData;

  subtotal: number;
  shipping: number;
  discount: number;
  total: number;

  status: OrderStatus;

  createdAt: Date;

}