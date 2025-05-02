
import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useNavigate, useLocation } from 'react-router-dom';
import { Award, Clock, RefreshCw, Check, Home, Star } from 'lucide-react';
import { toast } from 'sonner';
import { v4 as uuidv4 } from 'uuid';
import { motion } from 'framer-motion';
import EnhancedEmotionDetector from '../emotion/EnhancedEmotionDetector';
import FloatingEmojiAnimation from './FloatingEmojiAnimation';
import './WordScramble.css';

// Word categories
const WORD_CATEGORIES = {
  animals: {
    beginner: ['cat', 'dog', 'fox', 'pig', 'cow', 'hen'],
    intermediate: ['tiger', 'zebra', 'camel', 'horse', 'sheep', 'whale'],
    expert: ['elephant', 'giraffe', 'penguin', 'dolphin', 'kangaroo', 'panther']
  },
  fruits: {
    beginner: ['fig', 'pear', 'lime', 'plum', 'kiwi'],
    intermediate: ['apple', 'mango', 'grape', 'peach', 'melon'],
    expert: ['papaya', 'banana', 'orange', 'cherry', 'dragonfruit']
  },
  countries: {
    beginner: ['peru', 'cuba', 'fiji', 'mali', 'chad'],
    intermediate: ['spain', 'japan', 'egypt', 'italy', 'korea'],
    expert: ['germany', 'canada', 'brazil', 'australia', 'singapore']
  },
  emotions: {
    beginner: ['sad', 'joy', 'mad', 'calm', 'glad'],
    intermediate: ['happy', 'angry', 'scared', 'proud', 'upset'],
    expert: ['anxious', 'excited', 'nervous', 'relaxed', 'worried']
  }
};

// Background images for different emotions
const EMOTION_BACKGROUNDS = {
  happy: 'https://i.pinimg.com/736x/3c/c2/4c/3cc24c1323758ad3ac771422cca85b16.jpg',
  sad: 'https://i.pinimg.com/736x/af/a3/93/afa3935151761fafefe50b3b4cf4e22b.jpg',
  angry: 'https://i.pinimg.com/736x/1b/c2/54/1bc254fc6ac4e9bc66c906b8e222c9e5.jpg',
  surprised: 'https://i.pinimg.com/736x/b5/08/2c/b5082cfb446b91fde276b51692f61f8b.jpg',
  disgusted: 'https://i.pinimg.com/736x/e3/ed/87/e3ed8733e6a1ff0400821e2c829a11bd.jpg',
  fearful: 'https://i.pinimg.com/736x/86/b6/59/86b659584ccc8d660248fef17e6dad7b.jpg',
  neutral: 'https://i.pinimg.com/736x/03/98/cb/0398cbb268528dbad35799ad602128be.jpg',
};

// Settings for different difficulty levels
const difficultySettings = {
  beginner: {
    timePerWord: 120,
    pointsPerCorrect: 10,
    fastBonus: 5,
    fastTime: 30,
    completionBonus: 10
  },
  intermediate: {
    timePerWord: 90,
    pointsPerCorrect: 20,
    fastBonus: 10,
    fastTime: 20,
    completionBonus: 20,
    penaltyPerWrong: 5
  },
  expert: {
    timePerWord: 60,
    pointsPerCorrect: 30,
    fastBonus: 15,
    fastTime: 10,
    completionBonus: 30,
    penaltyPerWrong: 10
  }
};

const WordScrambleGame: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [gameStarted, setGameStarted] = useState<boolean>(false);
  const [currentWordIndex, setCurrentWordIndex] = useState<number>(0);
  const [words, setWords] = useState<string[]>([]);
  const [scrambledWord, setScrambledWord] = useState<string>('');
  const [userInput, setUserInput] = useState<string>('');
  const [score, setScore] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [gameSessionId] = useState<string>(uuidv4());
  const [emotionLog, setEmotionLog] = useState<{ emotion: string, intensity: number, timestamp: string }[]>([]);
  const [showEmoji, setShowEmoji] = useState<'happy' | 'sad' | null>(null);
  const [wrongAttempts, setWrongAttempts] = useState<number>(0);
  const [currentBackground, setCurrentBackground] = useState<string>(EMOTION_BACKGROUNDS.neutral);
  const [selectedCategory, setSelectedCategory] = useState<keyof typeof WORD_CATEGORIES>('animals');
  const [difficulty, setDifficulty] = useState<'beginner' | 'intermediate' | 'expert'>('beginner');
  const [gameStats, setGameStats] = useState<{
    correct: number;
    incorrect: number;
    timeBonus: number;
    completionBonus: number;
  }>({
    correct: 0,
    incorrect: 0,
    timeBonus: 0,
    completionBonus: 0
  });

  // Get initial difficulty from route state if available
  useEffect(() => {
    if (location.state?.difficulty) {
      setDifficulty(location.state.difficulty);
    }
  }, [location.state]);

  // Select random words based on difficulty and category
  const selectRandomWords = useCallback(() => {
    const categoryWords = WORD_CATEGORIES[selectedCategory][difficulty];
    const wordCount = 5; // Fixed word count per session
    const shuffled = [...categoryWords].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, wordCount);
  }, [difficulty, selectedCategory]);

  // Scramble the current word
  const scrambleCurrentWord = useCallback((word: string) => {
    const wordArray = word.split('');
    for (let i = wordArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [wordArray[i], wordArray[j]] = [wordArray[j], wordArray[i]];
    }
    
    // Make sure the scrambled word is different from the original
    const scrambled = wordArray.join('');
    if (scrambled === word && word.length > 1) {
      return scrambleCurrentWord(word);
    }
    return scrambled;
  }, []);

  // Initialize game
  const startGame = useCallback(() => {
    const selectedWords = selectRandomWords();
    setWords(selectedWords);
    setCurrentWordIndex(0);
    setScrambledWord(scrambleCurrentWord(selectedWords[0]));
    setScore(0);
    setTimeLeft(difficultySettings[difficulty].timePerWord);
    setGameStarted(true);
    setIsCorrect(null);
    setGameOver(false);
    setWrongAttempts(0);
    setGameStats({
      correct: 0,
      incorrect: 0,
      timeBonus: 0,
      completionBonus: 0
    });
    setEmotionLog([]);
    setUserInput('');
    
    toast.success(`Starting ${difficulty} level with ${selectedCategory}!`);
  }, [difficulty, scrambleCurrentWord, selectRandomWords, selectedCategory]);

  // Timer effect
  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (gameStarted && !gameOver && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            // Time's up for this word
            handleTimeUp();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [gameStarted, timeLeft, gameOver]);

  // Handle time up for a word
  const handleTimeUp = () => {
    setIsCorrect(false);
    setShowEmoji('sad');
    setGameStats(prev => ({...prev, incorrect: prev.incorrect + 1}));
    
    setTimeout(() => {
      moveToNextWord();
    }, 1500);
  };

  // Handle emotion detection
  const handleEmotionDetected = (emotion: string, intensity = 70) => {
    const timestamp = new Date().toISOString();
    const newEmotionLog = [...emotionLog, { emotion, intensity, timestamp }];
    setEmotionLog(newEmotionLog);
    
    // Update background based on emotion
    if (emotion === 'happy' || emotion === 'surprised') {
      setCurrentBackground(EMOTION_BACKGROUNDS.happy);
    } else if (emotion === 'sad') {
      setCurrentBackground(EMOTION_BACKGROUNDS.sad);
    } else if (emotion === 'angry') {
      setCurrentBackground(EMOTION_BACKGROUNDS.angry);
    } else if (emotion === 'fear') {
      setCurrentBackground(EMOTION_BACKGROUNDS.fearful);
    } else if (emotion === 'disgust') {
      setCurrentBackground(EMOTION_BACKGROUNDS.disgusted);
    } else {
      setCurrentBackground(EMOTION_BACKGROUNDS.neutral);
    }
    
    // In a real app, this would send the emotion data to the backend
    console.log('Emotion detected:', emotion, 'intensity:', intensity, 'at', timestamp);
  };

  // Check the user's answer
  const checkAnswer = () => {
    const currentWord = words[currentWordIndex];
    const isAnswerCorrect = userInput.toLowerCase().trim() === currentWord.toLowerCase();
    
    setIsCorrect(isAnswerCorrect);
    
    if (isAnswerCorrect) {
      // Calculate points
      let pointsEarned = difficultySettings[difficulty].pointsPerCorrect;
      
      // Add time bonus if answered quickly
      const timeSpent = difficultySettings[difficulty].timePerWord - timeLeft;
      let timeBonus = 0;
      
      if (timeSpent <= difficultySettings[difficulty].fastTime) {
        timeBonus = difficultySettings[difficulty].fastBonus;
        setGameStats(prev => ({
          ...prev, 
          correct: prev.correct + 1,
          timeBonus: prev.timeBonus + timeBonus
        }));
        toast.success(`Fast bonus: +${timeBonus}!`);
      } else {
        setGameStats(prev => ({...prev, correct: prev.correct + 1}));
      }
      
      setScore(prev => prev + pointsEarned + timeBonus);
      setShowEmoji('happy');
      setWrongAttempts(0);
      
      toast.success('Correct!');
      
      setTimeout(() => {
        moveToNextWord();
      }, 1500);
    } else {
      // Handle incorrect answer
      setWrongAttempts(prev => prev + 1);
      setShowEmoji('sad');
      
      if (difficulty !== 'beginner' && difficultySettings[difficulty].penaltyPerWrong) {
        setScore(prev => Math.max(0, prev - difficultySettings[difficulty].penaltyPerWrong));
        toast.error(`Wrong answer! -${difficultySettings[difficulty].penaltyPerWrong} points`);
      } else {
        toast.error('Wrong answer! Try again');
      }
      
      setGameStats(prev => ({...prev, incorrect: prev.incorrect + 1}));
      
      // For beginner level, we don't penalize multiple tries
      // For other levels, move to next word after certain wrong attempts
      if (difficulty !== 'beginner' && wrongAttempts >= 1) {
        setTimeout(() => {
          moveToNextWord();
        }, 1500);
      }
    }
  };

  // Move to the next word or end game
  const moveToNextWord = () => {
    const nextIndex = currentWordIndex + 1;
    
    if (nextIndex < words.length) {
      setCurrentWordIndex(nextIndex);
      setScrambledWord(scrambleCurrentWord(words[nextIndex]));
      setTimeLeft(difficultySettings[difficulty].timePerWord);
      setUserInput('');
      setIsCorrect(null);
      setWrongAttempts(0);
    } else {
      // Game over - all words completed
      finishGame(true);
    }
  };

  // Finish the game
  const finishGame = (completed: boolean) => {
    setGameStarted(false);
    setGameOver(true);
    
    if (completed) {
      const completionBonus = difficultySettings[difficulty].completionBonus;
      setScore(prev => prev + completionBonus);
      setGameStats(prev => ({...prev, completionBonus}));
      toast.success(`Game completed! Bonus: +${completionBonus}`);
    }
    
    // In a real app, this would save game stats to the database
    const gameSession = {
      id: gameSessionId,
      childId: 'current-child-id', // This would be from the auth context
      gameType: 'word-scramble',
      level: difficulty,
      startTime: new Date().toISOString(),
      endTime: new Date().toISOString(),
      score: score,
      emotionData: emotionLog.map(log => ({
        emotion: log.emotion,
        intensity: log.intensity,
        timestamp: log.timestamp
      })),
      difficulty: difficulty
    };
    
    console.log('Game session data:', gameSession);
  };

  // Reset the game
  const resetGame = () => {
    setGameStarted(false);
    setCurrentWordIndex(0);
    setWords([]);
    setScrambledWord('');
    setUserInput('');
    setScore(0);
    setTimeLeft(0);
    setIsCorrect(null);
    setGameOver(false);
    setWrongAttempts(0);
    setEmotionLog([]);
  };

  // Exit the game
  const exitGame = () => {
    navigate('/games');
  };

  // Handle keyboard input
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && gameStarted && !gameOver && userInput.trim()) {
      checkAnswer();
    }
  };

  return (
    <div 
      className="word-scramble" 
      style={{ backgroundImage: `url(${currentBackground})` }}
    >
      {showEmoji && (
        <FloatingEmojiAnimation
          type={showEmoji}
          count={8}
          onComplete={() => setShowEmoji(null)}
        />
      )}

      <motion.button
        className="back-button"
        onClick={exitGame}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Home className="h-4 w-4" /> Back to Games
      </motion.button>

      <div className="word-scramble-content">
        <div className="game-header">
          <h1>Word Scramble</h1>
          <p className="text-lg mb-4">Unscramble the letters to form the correct word!</p>
          
          <div className="game-info">
            <div className="score">
              <Award className="h-5 w-5" /> Score: {score}
            </div>
            
            {gameStarted && !gameOver && (
              <div className="timer">
                <Clock className="h-5 w-5" /> Time: {timeLeft}s
              </div>
            )}
            
            {gameStarted && !gameOver && (
              <div className="moves">
                <Star className="h-5 w-5" /> Word: {currentWordIndex + 1}/{words.length}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {!gameStarted && !gameOver ? (
              <Card className="p-6">
                <h2 className="text-2xl font-bubblegum mb-4 text-center">Choose Your Options</h2>
                
                <div className="mb-4">
                  <h3 className="font-bubblegum mb-2 text-center">Difficulty</h3>
                  <div className="difficulty-selector">
                    <motion.button 
                      className={`difficulty-btn beginner ${difficulty === 'beginner' ? 'active' : ''}`}
                      onClick={() => setDifficulty('beginner')}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Beginner
                    </motion.button>
                    <motion.button 
                      className={`difficulty-btn intermediate ${difficulty === 'intermediate' ? 'active' : ''}`}
                      onClick={() => setDifficulty('intermediate')}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Intermediate
                    </motion.button>
                    <motion.button 
                      className={`difficulty-btn expert ${difficulty === 'expert' ? 'active' : ''}`}
                      onClick={() => setDifficulty('expert')}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Expert
                    </motion.button>
                  </div>
                </div>
                
                <div className="mb-6">
                  <h3 className="font-bubblegum mb-2 text-center">Word Category</h3>
                  <div className="categories">
                    {Object.keys(WORD_CATEGORIES).map((category) => (
                      <motion.button
                        key={category}
                        className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(category as keyof typeof WORD_CATEGORIES)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </motion.button>
                    ))}
                  </div>
                </div>
                
                <div className="bg-therapy-gray p-4 rounded-xl mb-6">
                  <h3 className="font-bubblegum mb-2">Game Rules:</h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Unscramble the letters to form a word</li>
                    <li>Each correct answer gives you {difficultySettings[difficulty].pointsPerCorrect} points</li>
                    <li>Fast answers (within {difficultySettings[difficulty].fastTime}s) earn extra {difficultySettings[difficulty].fastBonus} points</li>
                    <li>Complete all words for a bonus of {difficultySettings[difficulty].completionBonus} points</li>
                    {difficulty !== 'beginner' && (
                      <li>Wrong answers cost you {difficultySettings[difficulty].penaltyPerWrong} points</li>
                    )}
                  </ul>
                </div>
                
                <motion.button 
                  onClick={startGame} 
                  className="check-btn w-full"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Start Game
                </motion.button>
              </Card>
            ) : gameOver ? (
              <Card className="p-6">
                <h2 className="text-3xl font-bubblegum text-green-600 mb-4 text-center">
                  Game Over!
                </h2>
                
                <div className="bg-therapy-gray p-4 rounded-xl mb-6">
                  <h3 className="text-2xl font-bubblegum mb-4 text-center">Final Score: {score}</h3>
                  
                  <div className="stats-grid">
                    <div className="stat-box">
                      <p className="font-medium">Correct Answers</p>
                      <p className="text-xl text-green-600">{gameStats.correct}</p>
                    </div>
                    <div className="stat-box">
                      <p className="font-medium">Incorrect Answers</p>
                      <p className="text-xl text-red-600">{gameStats.incorrect}</p>
                    </div>
                    <div className="stat-box">
                      <p className="font-medium">Time Bonuses</p>
                      <p className="text-xl text-blue-600">+{gameStats.timeBonus}</p>
                    </div>
                    <div className="stat-box">
                      <p className="font-medium">Completion Bonus</p>
                      <p className="text-xl text-purple-600">+{gameStats.completionBonus}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-center gap-4">
                  <motion.button 
                    onClick={() => {resetGame(); startGame();}} 
                    className="play-again-btn flex items-center gap-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <RefreshCw className="h-4 w-4" />
                    Play Again
                  </motion.button>
                  <motion.button 
                    onClick={exitGame} 
                    className="back-button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Home className="h-4 w-4" />
                    Exit Game
                  </motion.button>
                </div>
              </Card>
            ) : (
              <Card className="p-6">
                <div className="word-container">
                  <h2 className="text-lg text-gray-600 mb-4">Unscramble this word:</h2>
                  
                  <div className="scrambled-word">
                    {scrambledWord.split('').map((letter, index) => (
                      <motion.div 
                        key={index}
                        className="letter-tile"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        {letter}
                      </motion.div>
                    ))}
                  </div>
                  
                  {difficulty === 'beginner' && (
                    <div className="hint">
                      Hint: This word has {words[currentWordIndex]?.length} letters and is related to {selectedCategory}
                    </div>
                  )}
                  
                  <div className="letter-input">
                    <input
                      type="text"
                      value={userInput}
                      onChange={(e) => setUserInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      className={`${
                        isCorrect === true
                          ? 'border-green-500 bg-green-50'
                          : isCorrect === false
                          ? 'border-red-500 bg-red-50'
                          : 'border-gray-300'
                      }`}
                      placeholder="Type your answer here..."
                      autoFocus
                    />
                  </div>
                  
                  <motion.button 
                    onClick={checkAnswer} 
                    disabled={!userInput.trim()} 
                    className="check-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Check className="h-5 w-5 inline mr-2" /> Check Answer
                  </motion.button>
                  
                  {isCorrect === true && (
                    <div className="result-message correct">
                      Correct! Well done!
                    </div>
                  )}
                  
                  {isCorrect === false && (
                    <div className="result-message incorrect">
                      {difficulty === 'beginner' ? 'Try again!' : `The correct word was: ${words[currentWordIndex]}`}
                    </div>
                  )}
                </div>
              </Card>
            )}
          </div>
          
          <div className="lg:col-span-1">
            <Card className="h-full p-4">
              <h2 className="text-2xl font-bubblegum mb-4 text-center">Emotion Tracker</h2>
              
              <EnhancedEmotionDetector 
                gameId={gameSessionId}
                isGameActive={gameStarted && !gameOver}
                onEmotionDetected={handleEmotionDetected}
                autoStart={true}
                showControls={false}
              />
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WordScrambleGame;
