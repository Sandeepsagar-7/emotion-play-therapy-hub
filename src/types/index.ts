
export type UserRole = 'therapist' | 'child';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatarUrl?: string;
}

export interface Therapist extends User {
  role: 'therapist';
  email: string;
  children?: Child[];
}

export interface Child extends User {
  role: 'child';
  age?: number;
  therapistId: string;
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
}

export type GameType = 
  | 'memory-match'
  | 'word-builder'
  | 'sound-match'
  | 'rhyme-time'
  | 'word-scramble';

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
