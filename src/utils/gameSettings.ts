
import { GameType } from '@/types';

// Timer settings per difficulty level (in seconds)
export const timerSettings = {
  beginner: 120,
  intermediate: 90,
  expert: 60
};

// Question count per game type and difficulty level
export interface QuestionCountSettings {
  [key: string]: {
    beginner: number;
    intermediate: number;
    expert: number;
  };
}

export const questionCounts: QuestionCountSettings = {
  'memory-match': {
    beginner: 4,  // 4 rounds (pairs)
    intermediate: 8,  // 8 rounds (pairs)
    expert: 10    // 10 rounds (pairs)
  },
  'word-scramble': {
    beginner: 5,
    intermediate: 8,
    expert: 10
  },
  'sound-match': {
    beginner: 5,
    intermediate: 8,
    expert: 10
  },
  'spell-bee': {
    beginner: 5,
    intermediate: 10,
    expert: 12
  },
  'word-play': {
    beginner: 4,
    intermediate: 6,
    expert: 10
  },
  'rhyme-time': {
    beginner: 4,
    intermediate: 6,
    expert: 10
  }
};

// Scoring system
export interface ScoringSystem {
  correctAnswer: number;
  fastBonus: number;
  fastTime: number; // seconds
  wrongAnswer: number;
  completionBonus: number;
}

export const scoringSystem: Record<'beginner' | 'intermediate' | 'expert', ScoringSystem> = {
  beginner: {
    correctAnswer: 10,
    fastBonus: 5,
    fastTime: 30, // If answered within 30 seconds
    wrongAnswer: 0, // No penalty in beginner mode
    completionBonus: 10
  },
  intermediate: {
    correctAnswer: 20,
    fastBonus: 10,
    fastTime: 20, // If answered within 20 seconds
    wrongAnswer: -5,
    completionBonus: 20
  },
  expert: {
    correctAnswer: 30,
    fastBonus: 15,
    fastTime: 10, // If answered within 10 seconds
    wrongAnswer: -10,
    completionBonus: 30
  }
};

// Game-specific settings
export interface GameSettings {
  memoryMatch: {
    cardCount: {
      beginner: number;
      intermediate: number;
      expert: number;
    };
    showHints: {
      beginner: boolean;
      intermediate: boolean;
      expert: boolean;
    };
  };
  wordScramble: {
    wordLength: {
      beginner: number[];
      intermediate: number[];
      expert: number[];
    };
    audioHint: {
      beginner: boolean;
      intermediate: boolean;
      expert: boolean;
    };
  };
  soundMatch: {
    optionsCount: {
      beginner: number;
      intermediate: number;
      expert: number;
    };
    replayAllowed: {
      beginner: boolean;
      intermediate: boolean;
      expert: boolean;
    };
  };
  spellBee: {
    showContext: {
      beginner: boolean;
      intermediate: boolean;
      expert: boolean;
    };
    showHints: {
      beginner: boolean;
      intermediate: boolean;
      expert: boolean;
    };
    autoSuggest: {
      beginner: boolean;
      intermediate: boolean;
      expert: boolean;
    };
  };
  wordPlay: {
    categoryCount: {
      beginner: number;
      intermediate: number;
      expert: number;
    };
  };
  rhymeTime: {
    showImages: {
      beginner: boolean;
      intermediate: boolean;
      expert: boolean;
    };
    showContextSentence: {
      beginner: boolean;
      intermediate: boolean;
      expert: boolean;
    };
  };
}

export const gameSettings: GameSettings = {
  memoryMatch: {
    cardCount: {
      beginner: 10, // 5 pairs
      intermediate: 16, // 8 pairs
      expert: 20 // 10 pairs
    },
    showHints: {
      beginner: true,
      intermediate: false,
      expert: false
    }
  },
  wordScramble: {
    wordLength: {
      beginner: [3, 4], // 3-4 letter words
      intermediate: [5, 6], // 5-6 letter words
      expert: [7, 8, 9] // 7+ letter words
    },
    audioHint: {
      beginner: true,
      intermediate: false,
      expert: false
    }
  },
  soundMatch: {
    optionsCount: {
      beginner: 3,
      intermediate: 4,
      expert: 5
    },
    replayAllowed: {
      beginner: true,
      intermediate: true,
      expert: false
    }
  },
  spellBee: {
    showContext: {
      beginner: true,
      intermediate: true,
      expert: false
    },
    showHints: {
      beginner: true,
      intermediate: false,
      expert: false
    },
    autoSuggest: {
      beginner: true,
      intermediate: false,
      expert: false
    }
  },
  wordPlay: {
    categoryCount: {
      beginner: 2,
      intermediate: 3,
      expert: 4
    }
  },
  rhymeTime: {
    showImages: {
      beginner: true,
      intermediate: true,
      expert: false
    },
    showContextSentence: {
      beginner: true,
      intermediate: true,
      expert: false
    }
  }
};

// Function to get game-specific settings
export function getGameSettings(gameType: GameType, difficulty: 'beginner' | 'intermediate' | 'expert') {
  const questionCount = questionCounts[gameType]?.[difficulty] || 5;
  const timePerQuestion = timerSettings[difficulty];
  const scoring = scoringSystem[difficulty];
  
  return {
    questionCount,
    timePerQuestion,
    scoring
  };
}

// Function to create a new game session object
export function createGameSession(
  childId: string,
  gameType: GameType,
  difficulty: 'beginner' | 'intermediate' | 'expert'
) {
  return {
    id: `session-${Date.now()}`,
    childId,
    gameType,
    level: difficulty,
    startTime: new Date().toISOString(),
    endTime: null,
    score: 0,
    questions: [],
    emotionLogs: []
  };
}

// Function to save a game session
export function saveGameSession(
  session: any,
  score: number,
  questions: any[],
  emotionLogs: any[]
) {
  const completedSession = {
    ...session,
    endTime: new Date().toISOString(),
    score,
    questions,
    emotionLogs
  };
  
  // In a real app, this would make an API call to save to MongoDB
  console.log('Saving game session:', completedSession);
  
  // Here you would normally make an API call similar to:
  // return fetch('/api/game-sessions', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(completedSession)
  // });
  
  return Promise.resolve(completedSession);
}
