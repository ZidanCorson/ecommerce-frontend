import { Address } from './address.model';
import { WebOrderQuantity } from './web-order-quantity.model';

export interface WebOrder {
  id: number;
  userId: number;
  address: Address;
  quantities: WebOrderQuantity[];
}