import { describe, it, expect } from 'vitest';
import { parseInstitutionName, generateVestibularDataset, calculateProgressPercentage, buildQuestionPrompt, normalizeGeminiResponse } from '../src/utils.js';
import { DEEPSEEK_API_ENDPOINT, buildDeepSeekProxyPayload } from '../src/deepseekProxyUtils.js';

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

  it('constrói prompt correto para perguntas de vestibular', () => {
    const prompt = buildQuestionPrompt('UNICAMP');
    expect(prompt).toContain('Gere seis perguntas de múltipla escolha de vestibular para a instituição UNICAMP');
    expect(prompt).toContain('Retorne apenas um JSON válido');
  });

  it('normaliza resposta da Gemini para um array de questões via predictions', () => {
    const sampleResponse = {
      predictions: [
        {
          content: '[{"subject":"Português","statement":"Pergunta","options":["A","B","C","D"],"correctIdx":0}]'
        }
      ]
    };

    const normalized = normalizeGeminiResponse(sampleResponse);
    expect(Array.isArray(normalized)).toBe(true);
    expect(normalized[0]).toEqual({
      subject: 'Português',
      statement: 'Pergunta',
      options: ['A', 'B', 'C', 'D'],
      correctIdx: 0
    });
  });

  it('normaliza resposta da Gemini para um array de questões via candidates', () => {
    const sampleResponse = {
      candidates: [
        {
          content: [
            { text: '[{"subject":"Português","statement":"Pergunta","options":["A","B","C","D"],"correctIdx":0}]' }
          ]
        }
      ]
    };

    const normalized = normalizeGeminiResponse(sampleResponse);
    expect(Array.isArray(normalized)).toBe(true);
    expect(normalized[0]).toEqual({
      subject: 'Português',
      statement: 'Pergunta',
      options: ['A', 'B', 'C', 'D'],
      correctIdx: 0
    });
  });

  it('gera fallback local se a resposta estiver vazia', () => {
    expect(() => normalizeGeminiResponse({ output: [] })).toThrow();
  });

  it('usa o endpoint correto do DeepSeek e payload válido', () => {
    expect(DEEPSEEK_API_ENDPOINT).toBe('https://api.deepseek.com/chat/completions');

    const payload = buildDeepSeekProxyPayload('Teste de prompt');
    expect(payload).toEqual({
      model: 'deepseek-v4-flash',
      messages: [
        { role: 'system', content: 'You are a helpful assistant.' },
        { role: 'user', content: 'Teste de prompt' }
      ],
      thinking: { type: 'enabled' },
      reasoning_effort: 'high',
      stream: false
    });
  });
});
