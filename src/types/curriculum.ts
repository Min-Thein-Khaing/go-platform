export type TrackId = 'basic' | 'advance' | 'gin-db';

export interface QuizQuestion {
  questionMy: string;
  optionsMy: string[];
  correctIndex: number;
  explanationMy: string;
}

export interface FlowStep {
  label: string;
  sublabelMy: string;
  accent?: 'cyan' | 'emerald' | 'amber';
}

export interface Lesson {
  id: string;
  trackId: TrackId;
  order: number;
  titleMy: string;
  subtitleEn: string;
  durationMin: number;
  repoFolder: string;
  entryFile: string;
  relatedFiles: string[];
  runnable: boolean;
  sampleOutput?: string;
  summaryMy: string;
  sectionsMy: {
    heading: string;
    body: string;
    codeHint?: string;
  }[];
  keyTakeawaysMy: string[];
  architectureFlow?: FlowStep[];
  quiz: QuizQuestion;
}

export interface Track {
  id: TrackId;
  badgeMy: string;
  titleMy: string;
  subtitleEn: string;
  descriptionMy: string;
  accentColor: string;
}
