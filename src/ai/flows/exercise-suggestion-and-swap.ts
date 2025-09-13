'use server';
/**
 * @fileOverview An AI agent for providing alternative exercise suggestions and allowing users to swap exercises.
 *
 * - suggestAlternativeExercises - A function that suggests alternative exercises based on user preferences and workout history.
 * - SuggestAlternativeExercisesInput - The input type for the suggestAlternativeExercises function.
 * - SuggestAlternativeExercisesOutput - The return type for the suggestAlternativeExercises function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAlternativeExercisesInputSchema = z.object({
  currentExercise: z.string().describe('The name of the current exercise.'),
  muscleGroup: z.string().describe('The muscle group targeted by the exercise.'),
  difficulty: z.enum(['easy', 'medium', 'hard']).describe('The difficulty level of the exercise.'),
  equipment: z.string().describe('The equipment available to the user (e.g., dumbbells, resistance bands, bodyweight only).'),
  userPreferences: z.string().describe('The user preferences for exercises (e.g. cardio, strength training)'),
  workoutHistory: z.string().describe('The user workout history'),
});
export type SuggestAlternativeExercisesInput = z.infer<typeof SuggestAlternativeExercisesInputSchema>;

const SuggestAlternativeExercisesOutputSchema = z.object({
  alternativeExercises: z.array(z.string()).describe('An array of alternative exercise names.'),
});
export type SuggestAlternativeExercisesOutput = z.infer<typeof SuggestAlternativeExercisesOutputSchema>;

export async function suggestAlternativeExercises(input: SuggestAlternativeExercisesInput): Promise<SuggestAlternativeExercisesOutput> {
  return suggestAlternativeExercisesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAlternativeExercisesPrompt',
  input: {schema: SuggestAlternativeExercisesInputSchema},
  output: {schema: SuggestAlternativeExercisesOutputSchema},
  prompt: `You are a personal trainer who can suggest alternative exercises for a given exercise.

  Given the following information, suggest 3 alternative exercises that target the same muscle group and are of similar difficulty.

  Current Exercise: {{{currentExercise}}}
  Muscle Group: {{{muscleGroup}}}
  Difficulty: {{{difficulty}}}
  Equipment: {{{equipment}}}
  User Preferences: {{{userPreferences}}}
  Workout History: {{{workoutHistory}}}

  Return the alternative exercises as a list of strings.
  `,
});

const suggestAlternativeExercisesFlow = ai.defineFlow(
  {
    name: 'suggestAlternativeExercisesFlow',
    inputSchema: SuggestAlternativeExercisesInputSchema,
    outputSchema: SuggestAlternativeExercisesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
