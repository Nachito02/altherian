import { classProfiles } from "./data/classes";
import { questions } from "./data/questions";
import type { AnimalProfile, ClassProfile, DimensionKey, ScoreMap } from "./types";

const dimensions: DimensionKey[] = [
  "pack",
  "solo",
  "day",
  "night",
  "calm",
  "aggressive",
  "water",
  "land",
];

export function createZeroScoreMap(): ScoreMap {
  return {
    pack: 0,
    solo: 0,
    day: 0,
    night: 0,
    calm: 0,
    aggressive: 0,
    water: 0,
    land: 0,
  };
}

export function calculateScoreBreakdown(answers: number[]): ScoreMap {
  const totals = createZeroScoreMap();

  questions.forEach((question, index) => {
    const answerIndex = answers[index];
    const option = question.options[answerIndex];
    if (!option) return;

    dimensions.forEach((dimension) => {
      totals[dimension] += option.scores[dimension] ?? 0;
    });
  });

  return totals;
}

function scoreProfile(weights: Partial<ScoreMap>, breakdown: ScoreMap): number {
  return dimensions.reduce((sum, dimension) => {
    return sum + (weights[dimension] ?? 0) * breakdown[dimension];
  }, 0);
}

function pickBestClass(breakdown: ScoreMap): ClassProfile {
  return classProfiles.reduce((best, current) => {
    return scoreProfile(current.weights, breakdown) > scoreProfile(best.weights, breakdown)
      ? current
      : best;
  }, classProfiles[0]);
}

function pickBestAnimal(classProfile: ClassProfile, breakdown: ScoreMap): AnimalProfile {
  return classProfile.animals.reduce((best, current) => {
    return scoreProfile(current.weights, breakdown) > scoreProfile(best.weights, breakdown)
      ? current
      : best;
  }, classProfile.animals[0]);
}

export function resolveResult(answers: number[]) {
  const scoreBreakdown = calculateScoreBreakdown(answers);
  const classProfile = pickBestClass(scoreBreakdown);
  const animal = pickBestAnimal(classProfile, scoreBreakdown);

  return {
    scoreBreakdown,
    classProfile,
    animal,
  };
}
