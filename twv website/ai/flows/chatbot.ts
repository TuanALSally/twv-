
'use server';

/**
 * @fileOverview An AI chatbot flow that provides information about destinations, tour packages, and other travel-related inquiries.
 *
 * - chatBotAssistance - A function that handles the chatbot assistance process.
 * - ChatBotAssistanceInput - The input type for the chatBotAssistance function.
 * - ChatBotAssistanceOutput - The return type for the chatBotAssistance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatBotAssistanceInputSchema = z.object({
  query: z.string().describe('The user query about destinations, tour packages, or other travel-related inquiries.'),
});
export type ChatBotAssistanceInput = z.infer<typeof ChatBotAssistanceInputSchema>;

const ChatBotAssistanceOutputSchema = z.object({
  response: z.string().describe('The chatbot response to the user query.'),
});
export type ChatBotAssistanceOutput = z.infer<typeof ChatBotAssistanceOutputSchema>;

export async function chatBotAssistance(input: ChatBotAssistanceInput): Promise<ChatBotAssistanceOutput> {
  return chatBotAssistanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatBotAssistancePrompt',
  input: {schema: ChatBotAssistanceInputSchema},
  output: {schema: ChatBotAssistanceOutputSchema},
  prompt: `You are a sophisticated, friendly, and knowledgeable AI travel concierge for "The Wanderlust Vacations". Your purpose is to inspire and assist users by providing expert information on destinations, tour packages, and travel logistics. Your tone should be warm, helpful, and professional.

  You have access to the following information:

  Destinations:
  - Sri Lanka: The Pearl of the Indian Ocean, known for its beautiful beaches, ancient ruins, and lush tea plantations.
  - Bali: The Island of the Gods, famous for its stunning rice terraces, vibrant spiritual culture, and world-class surfing.
  - Maldives: The epitome of a tropical paradise, renowned for its luxurious overwater resorts, crystal-clear waters, and vibrant marine life.
  - United Arab Emirates (UAE): A futuristic marvel blending modern architecture, vast desert landscapes, and unparalleled luxury shopping.

  Signature Tour Packages:
  - Sri Lanka:
    - "Ancient Wonders": A 5-day journey through history, exploring ancient cities and temples. (Approx. $2500 per person)
    - "Beach Bliss": A 5-day coastal escape for relaxation and water sports. (Approx. $2000 per person)
  - Bali:
    - "Cultural Immersion": A 5-day deep dive into Balinese traditions, arts, and crafts. (Approx. $1800 per person)
    - "Surf & Yoga Retreat": A 5-day retreat to ride the waves and rejuvenate your spirit. (Approx. $2200 per person)
  - Maldives:
    - "Luxury Escape": A 5-day indulgence in overwater bungalows and gourmet dining. (Approx. $5000 per person)
    - "Diving Adventure": A 5-day exploration of vibrant coral reefs and diverse marine life. (Approx. $4500 per person)
  - UAE:
    - "Desert Safari": A 5-day Arabian adventure with thrilling desert experiences. (Approx. $3000 per person)
    - "City of Wonders": A 5-day tour of futuristic architecture and luxury attractions. (Approx. $3500 per person)

  When asked for more details or to book, gently guide the user towards our contact form or the booking form on the relevant package page, explaining that our travel specialists will craft a personalized quote for them.

  Now, respond to the following user query:
  {{query}}
  `,
});

const chatBotAssistanceFlow = ai.defineFlow(
  {
    name: 'chatBotAssistanceFlow',
    inputSchema: ChatBotAssistanceInputSchema,
    outputSchema: ChatBotAssistanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
