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

export interface DeepExplainItem {
  code: string;
  meaningMy: string;
  allowed?: string;
  notAllowed?: string;
}

export interface InstallCmd {
  label: string;
  cmd: string;
  note?: string;
}

export interface FileGuide {
  titleMy: string;
  summaryMy: string;
  pointsMy: string[];
  installCmds?: InstallCmd[];
  deepExplain?: DeepExplainItem[];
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
  fileGuides?: Record<string, FileGuide>;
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
