import { describe, it, expect, vi } from 'vitest';
import { PollinationsClient } from './src/lib/pollinations';

describe('PollinationsClient', () => {
  describe('generateBatch', () => {
    it('should only call onProgress for successful image generations', async () => {
      const client = new PollinationsClient();
      const prompts = [
        { prompt: 'a cute cat', genre: 'cats' },
        { prompt: 'a cute dog', genre: 'dogs' },
        { prompt: 'a cute bird', genre: 'birds' },
      ];

      const generateImageSpy = vi
        .spyOn(client, 'generateImage')
        .mockImplementation(async (prompt: string) => {
          if (prompt.includes('dog')) {
            throw new Error('Failed to generate dog image');
          }
          return {
            id: '1',
            url: 'http://example.com/image.png',
            prompt,
            genre: 'test',
            blob: new Blob(),
          };
        });

      const onProgress = vi.fn();
      await client.generateBatch(prompts, onProgress);

      expect(onProgress).toHaveBeenCalledTimes(2);

      generateImageSpy.mockRestore();
    });
  });
});
