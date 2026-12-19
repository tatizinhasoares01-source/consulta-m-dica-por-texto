export const ACCESS_PRICE = 9.9;
export const EXIT_PRICE = 7.59;
export const CONSULTATION_PRICE = 35;
export function formatPrice(value: number) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
export function getAccessPrice(discounted: boolean) {
  return discounted ? EXIT_PRICE : ACCESS_PRICE;
}
export function getCheckoutUrl(discounted: boolean) {
  return discounted ? 'https://pay.cakto.com.br/36ogmtr_1506446' : 'https://pay.cakto.com.br/ogekv3n_1505987';
}
