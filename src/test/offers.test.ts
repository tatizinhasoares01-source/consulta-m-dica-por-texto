import { describe, expect, it } from 'vitest';
import { CONSULTATION_PRICE, getAccessPrice } from '@/lib/offers';
describe('Preços do briefing', () => {
  it('cobra R$ 9,90 pelo acesso principal', () => expect(getAccessPrice(false)).toBe(9.9));
  it('oferece acesso de saída por R$ 7,59', () => expect(getAccessPrice(true)).toBe(7.59));
  it('mantém consulta adicional em R$ 35,00', () => expect(CONSULTATION_PRICE).toBe(35));
});
import { getCheckoutUrl } from '@/lib/offers';
it('direciona o acesso principal ao checkout informado', () => expect(getCheckoutUrl(false)).toBe('https://pay.cakto.com.br/ogekv3n_1505987'));
it('direciona a oferta de saída ao checkout informado', () => expect(getCheckoutUrl(true)).toBe('https://pay.cakto.com.br/36ogmtr_1506446'));
