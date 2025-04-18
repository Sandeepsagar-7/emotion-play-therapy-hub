
import { useState, useEffect, useCallback } from 'react';

export type DifficultyLevel = 'beginner' | 'intermediate' | 'expert';

interface UseDynamicDifficultyProps {
  initialDifficulty?: DifficultyLevel;
  correctAnswers: number;
  incorrectAnswers: number;
  emotions?: Array<{emotion: string; intensity: number}>;
  totalQuestions?: number;
  adjustmentThreshold?: number; // Minimum number of questions before considering adjustment
}

/**
 * A hook that dynamically adjusts game difficulty based on performance and emotions
 */
export function useDynamicDifficulty({
  initialDifficulty = 'beginner',
  correctAnswers,
  incorrectAnswers,
  emotions = [],
  totalQuestions = 10,
  adjustmentThreshold = 3
}: UseDynamicDifficultyProps) {
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(initialDifficulty);
  const [lastAdjustment, setLastAdjustment] = useState<Date | null>(null);
  const [emotionState, setEmotionState] = useState<'positive' | 'negative' | 'neutral'>('neutral');

  // Process emotions to determine emotional state
  useEffect(() => {
    if (emotions.length === 0) return;
    
    // Get the most recent emotions (last 5)
    const recentEmotions = emotions.slice(-5);
    
    // Categorize emotions
    const positiveEmotions = ['joy', 'excitement', 'focus'];
    const negativeEmotions = ['sadness', 'anger', 'fear', 'confusion'];
    
    let positiveCount = 0;
    let negativeCount = 0;
    
    recentEmotions.forEach(entry => {
      if (positiveEmotions.includes(entry.emotion)) {
        positiveCount += entry.intensity / 100;
      } else if (negativeEmotions.includes(entry.emotion)) {
        negativeCount += entry.intensity / 100;
      }
    });
    
    // Determine dominant emotional state
    if (positiveCount > negativeCount * 1.5) {
      setEmotionState('positive');
    } else if (negativeCount > positiveCount * 1.5) {
      setEmotionState('negative');
    } else {
      setEmotionState('neutral');
    }
  }, [emotions]);

  // Calculate performance metrics
  const totalAnswered = correctAnswers + incorrectAnswers;
  const accuracyRate = totalAnswered > 0 ? correctAnswers / totalAnswered : 0;
  
  // Adjust difficulty based on performance and emotions
  const adjustDifficulty = useCallback(() => {
    // Only adjust if we have enough data
    if (totalAnswered < adjustmentThreshold) return;
    
    // Prevent too frequent adjustments (minimum 30 seconds between adjustments)
    if (lastAdjustment && new Date().getTime() - lastAdjustment.getTime() < 30000) return;
    
    let newDifficulty = difficulty;
    
    // Performance-based adjustment
    if (accuracyRate >= 0.8) {
      // High accuracy, consider increasing difficulty
      if (difficulty === 'beginner') {
        newDifficulty = 'intermediate';
      } else if (difficulty === 'intermediate') {
        newDifficulty = 'expert';
      }
    } else if (accuracyRate <= 0.4) {
      // Low accuracy, consider decreasing difficulty
      if (difficulty === 'expert') {
        newDifficulty = 'intermediate';
      } else if (difficulty === 'intermediate') {
        newDifficulty = 'beginner';
      }
    }
    
    // Emotion-based adjustment (override performance in some cases)
    if (emotionState === 'negative' && (difficulty === 'expert' || difficulty === 'intermediate')) {
      // If child is frustrated/confused, lower difficulty
      newDifficulty = difficulty === 'expert' ? 'intermediate' : 'beginner';
    } else if (emotionState === 'positive' && accuracyRate >= 0.6 && difficulty === 'beginner') {
      // If child is doing well emotionally and reasonably well performance-wise
      newDifficulty = 'intermediate';
    }
    
    // Apply the change if different
    if (newDifficulty !== difficulty) {
      setDifficulty(newDifficulty);
      setLastAdjustment(new Date());
      
      console.log(`Difficulty adjusted from ${difficulty} to ${newDifficulty}`);
      console.log(`- Accuracy rate: ${(accuracyRate * 100).toFixed(1)}%`);
      console.log(`- Emotional state: ${emotionState}`);
      
      return true;
    }
    
    return false;
  }, [accuracyRate, difficulty, emotionState, lastAdjustment, totalAnswered, adjustmentThreshold]);
  
  return {
    difficulty,
    setDifficulty,
    emotionState,
    accuracyRate,
    adjustDifficulty
  };
}

export default useDynamicDifficulty;
