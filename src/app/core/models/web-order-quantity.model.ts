export interface WebOrderQuantity {
  id: number;
  product: { id: number; name: string; price: number };
  quantity: number;
}