'use server';

/**
 * @fileOverview A flow that adjusts workout plans based on user progress and performance.
 *
 * - adjustWorkoutPlan - Adjusts the workout plan based on user progress.
 * - AdaptiveWorkoutAdjustmentInput - The input type for the adjustWorkoutPlan function.
 * - AdaptiveWorkoutAdjustmentOutput - The return type for the adjustWorkoutPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdaptiveWorkoutAdjustmentInputSchema = z.object({
  userId: z.string().describe('The ID of the user.'),
  workoutPlan: z.string().describe('The current workout plan as a string.'),
  workoutHistory: z.string().describe('The user workout history as a string.'),
  performanceMetrics: z.string().describe('The performance metrics data as a string.'),
});
export type AdaptiveWorkoutAdjustmentInput = z.infer<
  typeof AdaptiveWorkoutAdjustmentInputSchema
>;

const AdaptiveWorkoutAdjustmentOutputSchema = z.object({
  adjustedWorkoutPlan: z.string().describe('The adjusted workout plan.'),
  explanation: z.string().describe('Explanation of the adjustments made.'),
});
export type AdaptiveWorkoutAdjustmentOutput = z.infer<
  typeof AdaptiveWorkoutAdjustmentOutputSchema
>;

export async function adjustWorkoutPlan(
  input: AdaptiveWorkoutAdjustmentInput
): Promise<AdaptiveWorkoutAdjustmentOutput> {
  return adaptiveWorkoutAdjustmentFlow(input);
}

const adaptiveWorkoutAdjustmentPrompt = ai.definePrompt({
  name: 'adaptiveWorkoutAdjustmentPrompt',
  input: {schema: AdaptiveWorkoutAdjustmentInputSchema},
  output: {schema: AdaptiveWorkoutAdjustmentOutputSchema},
  prompt: `You are an expert fitness coach who personalizes workout plans based on user progress.

  Based on the user's workout history, current workout plan, and performance metrics, adjust the workout plan to gradually increase difficulty and intensity.

  Consider these factors when making adjustments:
  - Progression: Increase reps, sets, or weight for exercises the user is consistently completing successfully.
  - Variety: Introduce new exercises or variations to prevent plateaus and maintain engagement.
  - Intensity: Adjust the rest time between sets, introduce supersets, or modify the workout structure to increase intensity.
  - User Feedback: Incorporate any feedback from the user regarding their experience with the current plan.

  Current Workout Plan:
  {{workoutPlan}}

  Workout History:
  {{workoutHistory}}

  Performance Metrics:
  {{performanceMetrics}}

  Adjusted Workout Plan:
  `, // Missing Handlebars closing curly braces were fixed
});

const adaptiveWorkoutAdjustmentFlow = ai.defineFlow(
  {
    name: 'adaptiveWorkoutAdjustmentFlow',
    inputSchema: AdaptiveWorkoutAdjustmentInputSchema,
    outputSchema: AdaptiveWorkoutAdjustmentOutputSchema,
  },
  async input => {
    const {output} = await adaptiveWorkoutAdjustmentPrompt(input);
    return output!;
  }
);
