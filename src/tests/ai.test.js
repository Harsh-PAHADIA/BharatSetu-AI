import { describe, it, expect, vi } from 'vitest';
import { askBharatSetu } from '../ai/civicBrain';

// Mock the gemini config to prevent actual API calls during tests
vi.mock('../config/gemini', () => ({
  model: {
    generateContent: vi.fn().mockResolvedValue({
      response: {
        text: () => "Mocked AI Response"
      }
    })
  }
}));

describe('AI Brain Pipeline Tests', () => {
  it('askBharatSetu should return mocked response', async () => {
    const response = await askBharatSetu('Test Query', 'English');
    expect(response).toBe('Mocked AI Response');
  });
});
