
export type UserRole = 'therapist' | 'child';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatarUrl?: string;
  password?: string;
}

export interface Therapist extends User {
  role: 'therapist';
  email: string;
  password: string;
  children?: Child[];
}

export interface Child extends User {
  role: 'child';
  age?: number;
  therapistId: string;
  password: string;
  gameStats?: GameStats;
  notes?: string;
  goals?: string;
}

export interface GameStats {
  memoryMatch?: GameTypeStats;
  wordBuilder?: GameTypeStats;
  soundMatch?: GameTypeStats;
  rhymeTime?: GameTypeStats;
  wordScramble?: GameTypeStats;
  spellBee?: GameTypeStats;
  wordPlay?: GameTypeStats;
}

export interface GameTypeStats {
  sessionsPlayed: number;
  averageScore: number;
  bestScore: number;
  timeSpent: number; // in minutes
  lastPlayed?: string;
}

export interface EmotionData {
  emotion: string;
  intensity: number;
  timestamp: string;
}

export interface GameSession {
  id: string;
  childId: string;
  gameType: GameType;
  startTime: string;
  endTime?: string;
  score?: number;
  emotionData: EmotionData[];
  difficulty: 'beginner' | 'intermediate' | 'expert';
  questions?: QuestionData[];
}

export interface QuestionData {
  questionId: number;
  answeredCorrectly: boolean;
  timeTaken: number;
}

export type GameType = 
  | 'memory-match'
  | 'word-builder'
  | 'sound-match'
  | 'rhyme-time'
  | 'word-scramble'
  | 'spell-bee'
  | 'word-play'
  | 'art-studio'
  | 'puzzle-world'
  | 'word-wizard';

export interface GameMetadata {
  id: GameType;
  name: string;
  description: string;
  iconName: string;
  color: string;
  available: boolean;
}

export interface MemoryCard {
  id: number;
  emoji: string;
  matched: boolean;
  flipped: boolean;
}

export interface ScheduledSession {
  id: string;
  childId: string;
  childName: string;
  date: string;
  timeStart: string;
  timeEnd: string;
  gameType: GameType;
  difficulty: 'beginner' | 'intermediate' | 'expert';
  notes?: string;
  completed: boolean;
}
