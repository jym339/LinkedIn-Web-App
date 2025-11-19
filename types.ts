export enum Tone {
  PROFESSIONAL = 'Professional',
  CASUAL = 'Casual',
  CONTROVERSIAL = 'Controversial/Debate',
  INSPIRATIONAL = 'Inspirational',
  EDUCATIONAL = 'Educational',
  STORYTELLING = 'Storytelling',
}

export enum Audience {
  GENERAL = 'General Connections',
  RECRUITERS = 'Recruiters',
  FOUNDERS = 'Founders & VCs',
  DEVELOPERS = 'Software Engineers',
  MARKETERS = 'Marketing Professionals',
  STUDENTS = 'Students',
}

export enum CommentStance {
  AGREE_AND_ADD = 'Agree & Add Insight',
  POLITELY_DISAGREE = 'Politely Disagree',
  ASK_QUESTION = 'Ask a Probing Question',
  APPRECIATION = 'Express Gratitude/Praise',
  WITTY = 'Witty/Humorous',
}

export interface PostGenerationParams {
  topic: string;
  tone: Tone;
  audience: Audience;
  keyPoints: string[];
}

export interface CommentGenerationParams {
  postContent: string;
  stance: CommentStance;
}

export interface GeneratedComment {
  text: string;
  id: string;
}
