export type Line = {
  id: number;
  product: string;
  price_cents: number;
  quantity: number;
};
export const subtotal = (lines: Line[]) =>
  lines.reduce((n, l) => n + l.price_cents * l.quantity, 0);
export const money = (n: number) => "$" + (n / 100).toFixed(2);
