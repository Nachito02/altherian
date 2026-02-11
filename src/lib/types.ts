export type DimensionKey =
  | "pack"
  | "solo"
  | "day"
  | "night"
  | "calm"
  | "aggressive"
  | "water"
  | "land";

export type EventType = "start_test" | "finish_test" | "share" | "view_result";

export type ScoreMap = Record<DimensionKey, number>;

export type Option = {
  label: string;
  scores: Partial<ScoreMap>;
};

export type Question = {
  id: string;
  prompt: string;
  options: Option[];
};

export type AnimalProfile = {
  key: string;
  name: string;
  blurb: string;
  emoji: string;
  weights: Partial<ScoreMap>;
  imagePath: string;
};

export type ClassProfile = {
  imagePath: string;
  key: string;
  name: string;
  tagline: string;
  description: string;
  color: string;
  animals: AnimalProfile[];
  weights: Partial<ScoreMap>;
};

export type StoredResult = {
  _id: string;
  createdAt: Date;
  answers: number[];
  classKey: string;
  animalKey: string;
  scoreBreakdown: ScoreMap;
};

export type StoredEvent = {
  _id: string;
  type: EventType;
  resultId?: string;
  createdAt: Date;
  ua?: string;
  country?: string;
};
