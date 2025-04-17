
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MemoryCard } from '@/types';
import { useNavigate } from 'react-router-dom';
import EmotionDetector from '../emotion/EmotionDetector';
import { Home, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

const emojiOptions = [
  '😀', '😢', '😠', '😮', '😕', '🥰', '😂', '😴'
];

const MemoryGame: React.FC = () => {
  const navigate = useNavigate();
  const [cards, setCards] = useState<MemoryCard[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<number>(0);
  const [moves, setMoves] = useState<number>(0);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  const [showEmotionDetector, setShowEmotionDetector] = useState<boolean>(true);
  const [difficulty] = useState<'beginner' | 'intermediate' | 'expert'>('beginner');
  const [emotionLog, setEmotionLog] = useState<{ emotion: string, timestamp: string }[]>([]);
  
  // Initialize the game
  useEffect(() => {
    initializeGame();
  }, []);
  
  // Check for matches
  useEffect(() => {
    if (flippedIndices.length === 2) {
      const [firstIndex, secondIndex] = flippedIndices;
      
      if (cards[firstIndex].emoji === cards[secondIndex].emoji) {
        // Match found
        const newCards = [...cards];
        newCards[firstIndex].matched = true;
        newCards[secondIndex].matched = true;
        
        setTimeout(() => {
          setCards(newCards);
          setFlippedIndices([]);
          setMatchedPairs(prev => prev + 1);
          
          // Log that a match was found (in a real app, this would trigger emotion detection)
          logEmotion('joy');
          toast.success('You found a match! 🎉');
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          setFlippedIndices([]);
          // Log that no match was found (would trigger different emotion detection)
          logEmotion('confusion');
        }, 1000);
      }
      
      setMoves(prev => prev + 1);
    }
  }, [flippedIndices, cards]);
  
  // Check for game over
  useEffect(() => {
    const totalPairs = cards.length / 2;
    if (matchedPairs === totalPairs && totalPairs > 0) {
      setIsGameOver(true);
      logEmotion('excitement');
      toast.success('You won! 🏆');
    }
  }, [matchedPairs, cards.length]);
  
  const initializeGame = () => {
    // Determine grid size based on difficulty
    let gridSize: number;
    switch (difficulty) {
      case 'expert':
        gridSize = 16; // 4x4 grid
        break;
      case 'intermediate':
        gridSize = 12; // 3x4 grid
        break;
      default:
        gridSize = 8; // 2x4 grid
    }
    
    // Create pairs of cards
    let emojis = [...emojiOptions].slice(0, gridSize / 2);
    let cardPairs = [...emojis, ...emojis];
    
    // Shuffle cards
    cardPairs = cardPairs.sort(() => Math.random() - 0.5);
    
    // Create card objects
    const newCards = cardPairs.map((emoji, index) => ({
      id: index,
      emoji,
      matched: false,
      flipped: false
    }));
    
    setCards(newCards);
    setFlippedIndices([]);
    setMatchedPairs(0);
    setMoves(0);
    setIsGameOver(false);
  };
  
  const handleCardClick = (index: number) => {
    // Prevent clicking same card or when two cards are already flipped
    if (
      flippedIndices.includes(index) || 
      flippedIndices.length >= 2 ||
      cards[index].matched
    ) {
      return;
    }
    
    const newFlippedIndices = [...flippedIndices, index];
    setFlippedIndices(newFlippedIndices);
    
    // Update card flipped state
    const newCards = [...cards];
    newCards[index].flipped = true;
    setCards(newCards);
  };
  
  const logEmotion = (emotion: string) => {
    const timestamp = new Date().toISOString();
    setEmotionLog(prev => [...prev, { emotion, timestamp }]);
    
    // In a real app, this would send the emotion data to the backend
    console.log('Emotion detected:', emotion, 'at', timestamp);
  };
  
  const resetGame = () => {
    initializeGame();
  };
  
  const exitGame = () => {
    navigate('/games');
  };
  
  return (
    <div className="container mx-auto p-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bubblegum text-therapy-vibrant-purple mb-2">
          Memory Match Game
        </h1>
        <p className="text-lg">Match the emotion pairs to win!</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="p-4">
            <CardContent className="p-2">
              <div className="flex justify-between items-center mb-4">
                <div className="text-lg">
                  <span className="font-medium">Moves:</span> {moves}
                </div>
                <div className="text-lg">
                  <span className="font-medium">Matches:</span> {matchedPairs}/{cards.length / 2}
                </div>
              </div>
              
              <div className={`grid gap-4 mx-auto max-w-md ${difficulty === 'beginner' ? 'grid-cols-4' : difficulty === 'intermediate' ? 'grid-cols-4' : 'grid-cols-4'}`}>
                {cards.map((card, index) => (
                  <div
                    key={index}
                    className={`
                      cursor-pointer h-20 w-20 perspective-500 transition-transform
                      ${card.matched ? 'opacity-60' : ''}
                    `}
                    onClick={() => handleCardClick(index)}
                  >
                    <div className={`relative w-full h-full transition-transform duration-500 transform-style-preserve-3d ${
                      card.flipped || card.matched ? 'rotate-y-180' : ''
                    }`}>
                      {/* Card back */}
                      <div className="absolute w-full h-full bg-gradient-to-br from-therapy-vibrant-purple to-therapy-vibrant-blue rounded-xl flex items-center justify-center shadow-md text-white font-bold text-xl backface-hidden">
                        ?
                      </div>
                      
                      {/* Card front */}
                      <div className="absolute w-full h-full bg-white rounded-xl flex items-center justify-center shadow-md text-4xl rotate-y-180 backface-hidden">
                        {card.emoji}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {isGameOver && (
                <div className="text-center mt-8">
                  <h2 className="text-2xl font-bubblegum text-green-600 mb-4">
                    Congratulations! You won! 🎉
                  </h2>
                  <div className="flex justify-center gap-4">
                    <Button onClick={resetGame} className="flex items-center gap-2">
                      <RefreshCw className="h-4 w-4" />
                      Play Again
                    </Button>
                    <Button variant="outline" onClick={exitGame} className="flex items-center gap-2">
                      <Home className="h-4 w-4" />
                      Exit Game
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
        
        <div className="lg:col-span-1">
          <Card className="h-full">
            <CardContent className="p-4">
              <h2 className="text-2xl font-bubblegum mb-4">Emotion Detector</h2>
              
              {showEmotionDetector ? (
                <EmotionDetector 
                  onEmotionDetected={logEmotion} 
                  gameId="memory-match"
                />
              ) : (
                <div className="text-center p-4">
                  <p className="mb-4">Emotion detection is currently disabled</p>
                  <Button onClick={() => setShowEmotionDetector(true)}>
                    Enable Emotion Detection
                  </Button>
                </div>
              )}
              
              <div className="mt-4">
                <h3 className="font-medium mb-2">Recent Emotions:</h3>
                <div className="max-h-40 overflow-y-auto space-y-2">
                  {emotionLog.slice().reverse().map((log, index) => (
                    <div key={index} className="text-sm bg-therapy-gray rounded p-2">
                      <span className="capitalize font-medium">{log.emotion}</span>
                      <span className="text-xs text-gray-500 ml-2">
                        {new Date(log.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <div className="flex justify-center mt-6">
        <Button variant="outline" onClick={exitGame} className="flex items-center gap-2">
          <Home className="h-4 w-4" />
          Back to Games
        </Button>
      </div>
    </div>
  );
};

export default MemoryGame;
