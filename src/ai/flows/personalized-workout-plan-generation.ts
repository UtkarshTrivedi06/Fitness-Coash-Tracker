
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
  fitnessGoal: z.string().describe('The primary fitness goal of the user (e.g., Gain Muscle, Lose Weight).'),
  trainingStyle: z.string().describe('The preferred training style of the user (e.g., Weight Training, Calisthenics).'),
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

const ExerciseSchema = z.object({
  name: z.string().describe('The name of the exercise.'),
  sets: z.number().describe('The number of sets.'),
  reps: z.string().describe('The number of reps or duration.'),
});

const WorkoutDaySchema = z.object({
  day: z.string().describe('The day of the week (e.g., Monday).'),
  workoutType: z.string().describe('The type of workout (e.g., Full Body Strength, Cardio, Rest).'),
  exercises: z.array(ExerciseSchema).describe('A list of exercises for the day.'),
  isRestDay: z.boolean().describe('Whether this is a rest day.'),
  completed: z.boolean().default(false).describe('Whether the workout is completed.'),
});

const PersonalizedWorkoutPlanOutputSchema = z.object({
  workoutPlan: z.array(WorkoutDaySchema).describe('A 7-day personalized workout plan based on the user input.'),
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
  prompt: `You are an expert fitness coach. Generate a structured 7-day personalized workout plan for the user based on the following information. Ensure the plan includes days for workouts and rest as appropriate, matching the user's preferences for workout days and frequency.

  **User Profile:**
  - Age: {{{age}}}
  - Gender: {{{gender}}}
  - Height: {{{height}}} cm
  - Weight: {{{weight}}} kg

  **Fitness & Lifestyle:**
  - Primary Fitness Goal: {{{fitnessGoal}}}
  - Preferred Training Style: {{{trainingStyle}}}
  - Current Workout Frequency: {{{workoutFrequency}}}
  - Fitness Level: {{{fitnessLevel}}}
  - Equipment Access: {{{equipmentAccess}}}
  - Average Sleep: {{{sleepHours}}} hours
  - Stress Levels: {{{stressLevels}}}
  - Boredom Tolerance: {{{boredomTolerance}}}

  **Preferences:**
  - Preferred Workout Days: {{#each preferredWorkoutDays}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  - Workouts Per Week: {{{workoutsPerWeek}}}
  - Preferred Workout Duration: {{{preferredWorkoutDuration}}}
  - Preferred Location: {{{preferredLocation}}}
  - Workout Style: {{{workoutStyle}}}
  - Plan Flexibility: {{{flexibilityPreference}}}

  **Assessment:**
  - Pushups: {{{pushups}}}
  - Squats: {{{squats}}}

  **Goals:**
  - Feel more confident: {{{confidenceGoal}}}
  - Live with less stress: {{{stressGoal}}}
  - Become best self: {{{bestSelfGoal}}}

  **Instructions:**
  1. Create a 7-day plan, starting from Monday.
  2. The plan must be tailored to the user's 'fitnessGoal' and 'trainingStyle'. For example, if goal is 'Gain Muscle', focus on hypertrophy; if 'Lose Weight', include cardio and strength.
  3. Adhere to the user's preferred workout days and number of workouts per week. Fill the remaining days as rest days.
  4. If 'sleepHours' is low or 'stressLevels' is high, include at least one 'Active Recovery' day with activities like stretching or light jogging.
  5. Tailor exercise difficulty to the user's 'fitnessLevel' and assessment results (pushups/squats).
  6. Select exercises based on 'equipmentAccess'.
  7. Return a structured JSON object that conforms to the output schema.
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
