'use server';
/**
 * @fileOverview Generates a personalized workout plan based on user input.
 *
 * - generatePersonalizedWorkoutPlan - A function that generates a personalized workout plan.
 * - PersonalizedWorkoutPlanInput - The input type for the generatePersonalizedWorkoutPlan function.
 * - PersonalizedWorkoutPlanOutput - The return type for the generatePersonalizedWorkoutPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedWorkoutPlanInputSchema = z.object({
  age: z.number().describe('The age of the user.'),
  gender: z.enum(['male', 'female', 'other']).describe('The gender of the user.'),
  height: z.number().describe('The height of the user in cm.'),
  weight: z.number().describe('The weight of the user in kg.'),
  workoutFrequency: z.string().describe('Current workout frequency of the user.'),
  fitnessLevel: z.string().describe('Fitness level of the user (beginner, intermediate, advanced).'),
  equipmentAccess: z.string().describe('Available equipment for the user (home, gym, outdoors).'),
  sleepHours: z.number().describe('Average sleep hours of the user.'),
  stressLevels: z.string().describe('Stress levels of the user (low, medium, high).'),
  boredomTolerance: z.string().describe('Boredom tolerance of the user (low, medium, high).'),
  preferredWorkoutDays: z.array(z.string()).describe('Days of the week the user wants to workout.'),
  workoutsPerWeek: z.number().describe('Number of workouts per week the user prefers.'),
  preferredWorkoutDuration: z.string().describe('Preferred workout duration (15, 30, 45, 60+ minutes).'),
  preferredLocation: z.string().describe('Preferred workout location (home, gym, outdoors).'),
  workoutStyle: z.string().describe('Preferred workout style (short intense vs longer steady).'),
  flexibilityPreference: z.string().describe('Flexibility preference (adaptive plan vs fixed).'),
  pushups: z.string().describe('Number of pushups the user can do (0-5, 6-15, 16-30, 30+).'),
  squats: z.string().describe('Number of squats the user can do (0-10, 11-25, 26-50, 50+).'),
  confidenceGoal: z.boolean().describe('Does the user want to feel more confident?'),
  stressGoal: z.boolean().describe('Does the user want to live with less stress?'),
  bestSelfGoal: z.boolean().describe('Is the user ready to start becoming their best self?'),
});
export type PersonalizedWorkoutPlanInput = z.infer<typeof PersonalizedWorkoutPlanInputSchema>;

const PersonalizedWorkoutPlanOutputSchema = z.object({
  workoutPlan: z.string().describe('A personalized workout plan based on the user input.'),
});
export type PersonalizedWorkoutPlanOutput = z.infer<typeof PersonalizedWorkoutPlanOutputSchema>;

export async function generatePersonalizedWorkoutPlan(
  input: PersonalizedWorkoutPlanInput
): Promise<PersonalizedWorkoutPlanOutput> {
  return personalizedWorkoutPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedWorkoutPlanPrompt',
  input: {schema: PersonalizedWorkoutPlanInputSchema},
  output: {schema: PersonalizedWorkoutPlanOutputSchema},
  prompt: `You are an expert fitness coach. Generate a personalized workout plan for the user based on the following information:

  Age: {{{age}}}
  Gender: {{{gender}}}
  Height: {{{height}}} cm
  Weight: {{{weight}}} kg
  Current Workout Frequency: {{{workoutFrequency}}}
  Fitness Level: {{{fitnessLevel}}}
  Equipment Access: {{{equipmentAccess}}}
  Sleep Hours: {{{sleepHours}}}
  Stress Levels: {{{stressLevels}}}
  Boredom Tolerance: {{{boredomTolerance}}}
  Preferred Workout Days: {{#each preferredWorkoutDays}}{{{this}}} {{/each}}
  Workouts Per Week: {{{workoutsPerWeek}}}
  Preferred Workout Duration: {{{preferredWorkoutDuration}}}
  Preferred Location: {{{preferredLocation}}}
  Workout Style: {{{workoutStyle}}}
  Flexibility Preference: {{{flexibilityPreference}}}
  Pushups: {{{pushups}}}
  Squats: {{{squats}}}
  Confidence Goal: {{{confidenceGoal}}}
  Stress Goal: {{{stressGoal}}}
  Best Self Goal: {{{bestSelfGoal}}}

  Create a workout plan that considers all of these factors. The workout plan should be clear and easy to follow.
`,
});

const personalizedWorkoutPlanFlow = ai.defineFlow(
  {
    name: 'personalizedWorkoutPlanFlow',
    inputSchema: PersonalizedWorkoutPlanInputSchema,
    outputSchema: PersonalizedWorkoutPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
