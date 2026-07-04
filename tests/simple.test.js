import { describe, it, expect } from 'vitest';
import { parseInstitutionName, generateVestibularDataset, calculateProgressPercentage } from '../src/utils.js';

describe('funções utilitárias do simulador', () => {
  it('converte URLs em nomes de instituição em maiúsculas', () => {
    expect(parseInstitutionName('https://www.unicamp.br')).toBe('UNICAMP');
  });

  it('gera 3 questões quando solicitado', () => {
    const dataset = generateVestibularDataset('https://www.usp.br');
    expect(dataset).toHaveLength(3);
    expect(dataset[0]).toHaveProperty('statement');
    expect(dataset[0].options).toHaveLength(4);
  });

  it('calcula a porcentagem de progresso corretamente', () => {
    expect(calculateProgressPercentage(2, 4)).toBe(50);
    expect(calculateProgressPercentage(0, 0)).toBe(0);
  });
});
