'use server';
/**
 * @fileOverview A Genkit flow for generating engaging and relevant headline options for a given article.
 *
 * - generateArticleHeadlines - A function that generates headline suggestions.
 * - GenerateArticleHeadlinesInput - The input type for the generateArticleHeadlines function.
 * - GenerateArticleHeadlinesOutput - The return type for the generateArticleHeadlines function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateArticleHeadlinesInputSchema = z.object({
  articleContent: z
    .string()
    .describe('The full content of the news article for which to generate headlines.'),
  numberOfHeadlines: z
    .number()
    .int()
    .min(1)
    .max(5)
    .default(3)
    .describe('The number of headline options to generate (between 1 and 5).'),
});
export type GenerateArticleHeadlinesInput = z.infer<
  typeof GenerateArticleHeadlinesInputSchema
>;

const GenerateArticleHeadlinesOutputSchema = z.object({
  headlines: z
    .array(z.string())
    .describe('An array of suggested engaging and relevant headlines for the article.'),
});
export type GenerateArticleHeadlinesOutput = z.infer<
  typeof GenerateArticleHeadlinesOutputSchema
>;

export async function generateArticleHeadlines(
  input: GenerateArticleHeadlinesInput
): Promise<GenerateArticleHeadlinesOutput> {
  return generateArticleHeadlinesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateArticleHeadlinesPrompt',
  input: {schema: GenerateArticleHeadlinesInputSchema},
  output: {schema: GenerateArticleHeadlinesOutputSchema},
  prompt: `You are a professional copywriter specializing in creating captivating news headlines.
Your goal is to generate {{numberOfHeadlines}} distinct, engaging, and relevant headline options for the following news article content.

Consider the main topic, key takeaways, and potential reader interest to craft headlines that will attract attention and accurately reflect the article's content.

Article Content:
{{articleContent}}

Generate exactly {{numberOfHeadlines}} headline options, formatted as a JSON array of strings.
`,
});

const generateArticleHeadlinesFlow = ai.defineFlow(
  {
    name: 'generateArticleHeadlinesFlow',
    inputSchema: GenerateArticleHeadlinesInputSchema,
    outputSchema: GenerateArticleHeadlinesOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
