export interface ShippingAddress {

  firstName: string;
  lastName: string;

  email: string;
  phone: string;

  address: string;
  apartment?: string;

  city: string;
  province: string;
  postalCode: string;
  country: string;

  notes?: string;

}