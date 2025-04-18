
import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import { Home, RefreshCw, CheckCircle, Clock, Award, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import EmotionDetector from '../emotion/EmotionDetector';
import { v4 as uuidv4 } from 'uuid';

// Rhyming pairs by difficulty level
const rhymesByLevel = {
  beginner: [
    { word1: 'cat', word2: 'hat', image1: '🐈', image2: '🎩' },
    { word1: 'dog', word2: 'log', image1: '🐕', image2: '🪵' },
    { word1: 'bear', word2: 'chair', image1: '🐻', image2: '🪑' },
    { word1: 'moon', word2: 'spoon', image1: '🌙', image2: '🥄' },
    { word1: 'car', word2: 'star', image1: '🚗', image2: '⭐' },
    { word1: 'bee', word2: 'tree', image1: '🐝', image2: '🌳' },
    { word1: 'fox', word2: 'box', image1: '🦊', image2: '📦' },
    { word1: 'cake', word2: 'snake', image1: '🎂', image2: '🐍' },
  ],
  intermediate: [
    { word1: 'mouse', word2: 'house', image1: '🐭', image2: '🏠' },
    { word1: 'rain', word2: 'train', image1: '🌧️', image2: '🚂' },
    { word1: 'king', word2: 'ring', image1: '👑', image2: '💍' },
    { word1: 'boat', word2: 'goat', image1: '⛵', image2: '🐐' },
    { word1: 'frog', word2: 'log', image1: '🐸', image2: '🪵' },
    { word1: 'light', word2: 'kite', image1: '💡', image2: '🪁' },
    { word1: 'whale', word2: 'mail', image1: '🐋', image2: '📬' },
    { word1: 'clock', word2: 'sock', image1: '🕰️', image2: '🧦' },
    { word1: 'pen', word2: 'hen', image1: '🖊️', image2: '🐔' },
    { word1: 'coat', word2: 'boat', image1: '🧥', image2: '⛵' },
  ],
  expert: [
    { word1: 'flower', word2: 'tower', image1: '🌸', image2: '🗼' },
    { word1: 'rose', word2: 'nose', image1: '🌹', image2: '👃' },
    { word1: 'plane', word2: 'crane', image1: '✈️', image2: '🏗️' },
    { word1: 'crown', word2: 'clown', image1: '👑', image2: '🤡' },
    { word1: 'bread', word2: 'thread', image1: '🍞', image2: '🧵' },
    { word1: 'moon', word2: 'balloon', image1: '🌙', image2: '🎈' },
    { word1: 'pill', word2: 'hill', image1: '💊', image2: '⛰️' },
    { word1: 'cat', word2: 'bat', image1: '🐈', image2: '🦇' },
    { word1: 'bear', word2: 'pear', image1: '🐻', image2: '🍐' },
    { word1: 'shell', word2: 'bell', image1: '🐚', image2: '🔔' },
    { word1: 'phone', word2: 'bone', image1: '📱', image2: '🦴' },
    { word1: 'nail', word2: 'whale', image1: '🔨', image2: '🐋' },
  ]
};

// Settings for different difficulty levels
const difficultySettings = {
  beginner: {
    pairCount: 4,
    timePerPair: 60, // in seconds
    pointsPerCorrect: 10,
    fastBonus: 5,
    fastTime: 30, // seconds
    completionBonus: 10
  },
  intermediate: {
    pairCount: 6,
    timePerPair: 45,
    pointsPerCorrect: 20,
    fastBonus: 10,
    fastTime: 20,
    completionBonus: 20,
    penaltyPerWrong: 5
  },
  expert: {
    pairCount: 10,
    timePerPair: 30,
    pointsPerCorrect: 30,
    fastBonus: 15,
    fastTime: 10,
    completionBonus: 30,
    penaltyPerWrong: 10
  }
};

const RhymeTimeGame: React.FC = () => {
  const navigate = useNavigate();
  const [difficulty, setDifficulty] = useState<'beginner' | 'intermediate' | 'expert'>('beginner');
  const [gameStarted, setGameStarted] = useState<boolean>(false);
  const [currentRoundIndex, setCurrentRoundIndex] = useState<number>(0);
  const [rhymes, setRhymes] = useState<any[]>([]);
  const [currentPair, setCurrentPair] = useState<any>(null);
  const [options, setOptions] = useState<any[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [timeTaken, setTimeTaken] = useState<number>(0);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [showEmotionDetector, setShowEmotionDetector] = useState<boolean>(true);
  const [gameSessionId] = useState<string>(uuidv4());
  const [emotionLog, setEmotionLog] = useState<{ emotion: string, timestamp: string }[]>([]);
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

  // Select random rhyme pairs based on difficulty
  const selectRandomPairs = useCallback(() => {
    const levelRhymes = rhymesByLevel[difficulty];
    const count = difficultySettings[difficulty].pairCount;
    const shuffled = [...levelRhymes].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  }, [difficulty]);

  // Generate options for the current round
  const generateOptions = useCallback((currentRhyme: any, allRhymes: any[]) => {
    // Always include the correct answer
    const options = [
      { word: currentRhyme.word2, image: currentRhyme.image2, isCorrect: true }
    ];
    
    // Add random incorrect options (words that don't rhyme with the current word)
    const incorrectOptions = allRhymes
      .filter(rhyme => rhyme.word1 !== currentRhyme.word1) // Exclude the current pair
      .map(rhyme => ({ word: rhyme.word2, image: rhyme.image2, isCorrect: false }));
    
    const shuffledIncorrect = [...incorrectOptions].sort(() => 0.5 - Math.random());
    const optionsNeeded = (difficulty === 'beginner' ? 3 : difficulty === 'intermediate' ? 4 : 5) - 1;
    
    options.push(...shuffledIncorrect.slice(0, optionsNeeded));
    
    // Shuffle all options
    return options.sort(() => 0.5 - Math.random());
  }, [difficulty]);

  // Initialize game
  const startGame = useCallback(() => {
    const selectedPairs = selectRandomPairs();
    setRhymes(selectedPairs);
    setCurrentRoundIndex(0);
    
    const firstPair = selectedPairs[0];
    setCurrentPair(firstPair);
    setOptions(generateOptions(firstPair, rhymesByLevel[difficulty]));
    
    setScore(0);
    setTimeLeft(difficultySettings[difficulty].timePerPair);
    setTimeTaken(0);
    setGameStarted(true);
    setIsCorrect(null);
    setGameOver(false);
    setSelectedOption(null);
    setGameStats({
      correct: 0,
      incorrect: 0,
      timeBonus: 0,
      completionBonus: 0
    });
    
    toast.success('Game started!');
  }, [difficulty, generateOptions, selectRandomPairs]);

  // Timer effect
  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (gameStarted && !gameOver && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            // Time's up for this round
            handleTimeUp();
            return 0;
          }
          return prev - 1;
        });
        setTimeTaken(prev => prev + 1);
      }, 1000);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [gameStarted, timeLeft, gameOver]);

  // Handle time up for a round
  const handleTimeUp = () => {
    setIsCorrect(false);
    setGameStats(prev => ({...prev, incorrect: prev.incorrect + 1}));
    
    setTimeout(() => {
      moveToNextRound();
    }, 1500);
  };

  // Check the user's answer
  const checkAnswer = (optionIndex: number) => {
    setSelectedOption(optionIndex);
    
    const selectedItem = options[optionIndex];
    const isAnswerCorrect = selectedItem.isCorrect;
    
    setIsCorrect(isAnswerCorrect);
    
    if (isAnswerCorrect) {
      // Calculate points
      let pointsEarned = difficultySettings[difficulty].pointsPerCorrect;
      
      // Add time bonus if answered quickly
      const timeSpent = difficultySettings[difficulty].timePerPair - timeLeft;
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
      
      // Log emotion on correct answer
      logEmotion('joy');
      toast.success('That rhymes! Good job!');
      
      setTimeout(() => {
        moveToNextRound();
      }, 1500);
    } else {
      // Handle incorrect answer
      if (difficulty !== 'beginner' && difficultySettings[difficulty].penaltyPerWrong) {
        setScore(prev => Math.max(0, prev - difficultySettings[difficulty].penaltyPerWrong));
        toast.error(`Wrong choice! -${difficultySettings[difficulty].penaltyPerWrong} points`);
      } else {
        toast.error('That doesn\'t rhyme! Try again');
      }
      
      setGameStats(prev => ({...prev, incorrect: prev.incorrect + 1}));
      
      // Log emotion on incorrect answer
      logEmotion('frustration');
      
      // For beginner level, we don't penalize multiple tries
      if (difficulty !== 'beginner') {
        setTimeout(() => {
          moveToNextRound();
        }, 1500);
      }
    }
  };

  // Move to the next round or end game
  const moveToNextRound = () => {
    const nextIndex = currentRoundIndex + 1;
    
    if (nextIndex < rhymes.length) {
      setCurrentRoundIndex(nextIndex);
      const nextPair = rhymes[nextIndex];
      setCurrentPair(nextPair);
      setOptions(generateOptions(nextPair, rhymesByLevel[difficulty]));
      setTimeLeft(difficultySettings[difficulty].timePerPair);
      setSelectedOption(null);
      setIsCorrect(null);
    } else {
      // Game over - all rounds completed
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
      logEmotion('accomplishment');
    }
    
    // In a real app, this would save game stats to the backend
    const gameSession = {
      id: gameSessionId,
      childId: 'current-child-id', // This would be from the auth context
      gameType: 'rhyme-time',
      startTime: new Date().toISOString(),
      endTime: new Date().toISOString(),
      score: score,
      emotionData: emotionLog.map(log => ({
        emotion: log.emotion,
        intensity: Math.random() * 100, // This would be from actual detection
        timestamp: log.timestamp
      })),
      difficulty: difficulty
    };
    
    console.log('Game session data:', gameSession);
  };

  // Log emotion
  const logEmotion = (emotion: string) => {
    const timestamp = new Date().toISOString();
    setEmotionLog(prev => [...prev, { emotion, timestamp }]);
    
    // In a real app, this would send the emotion data to the backend
    console.log('Emotion detected:', emotion, 'at', timestamp);
  };

  // Reset the game
  const resetGame = () => {
    setDifficulty('beginner');
    setGameStarted(false);
    setCurrentRoundIndex(0);
    setRhymes([]);
    setCurrentPair(null);
    setOptions([]);
    setScore(0);
    setTimeLeft(0);
    setTimeTaken(0);
    setIsCorrect(null);
    setGameOver(false);
    setSelectedOption(null);
  };

  // Exit the game
  const exitGame = () => {
    navigate('/games');
  };

  // Select difficulty
  const handleDifficultySelect = (level: 'beginner' | 'intermediate' | 'expert') => {
    setDifficulty(level);
  };

  return (
    <div className="container mx-auto p-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bubblegum text-therapy-vibrant-purple mb-2">
          Rhyme Time
        </h1>
        <p className="text-lg">Match the words that rhyme together!</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="p-4">
            <CardContent className="p-2">
              {!gameStarted && !gameOver ? (
                <div className="text-center p-6">
                  <h2 className="text-2xl font-bubblegum mb-6">Choose Difficulty</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <Button 
                      onClick={() => handleDifficultySelect('beginner')}
                      className={`py-6 ${difficulty === 'beginner' ? 'bg-therapy-green' : 'bg-therapy-gray'}`}
                    >
                      Beginner
                    </Button>
                    <Button 
                      onClick={() => handleDifficultySelect('intermediate')}
                      className={`py-6 ${difficulty === 'intermediate' ? 'bg-therapy-orange' : 'bg-therapy-gray'}`}
                    >
                      Intermediate
                    </Button>
                    <Button 
                      onClick={() => handleDifficultySelect('expert')}
                      className={`py-6 ${difficulty === 'expert' ? 'bg-therapy-purple' : 'bg-therapy-gray'}`}
                    >
                      Expert
                    </Button>
                  </div>
                  <div className="bg-therapy-gray p-4 rounded-xl mb-6">
                    <h3 className="font-bubblegum mb-2">Difficulty Info</h3>
                    <p className="mb-2">
                      <strong>Beginner:</strong> {difficultySettings.beginner.pairCount} rhyme pairs
                    </p>
                    <p className="mb-2">
                      <strong>Intermediate:</strong> {difficultySettings.intermediate.pairCount} rhyme pairs
                    </p>
                    <p>
                      <strong>Expert:</strong> {difficultySettings.expert.pairCount} rhyme pairs
                    </p>
                  </div>
                  <Button 
                    onClick={startGame} 
                    className="px-8 py-6 text-xl bg-therapy-vibrant-purple hover:bg-therapy-vibrant-purple/90"
                  >
                    Start Game
                  </Button>
                </div>
              ) : gameOver ? (
                <div className="text-center p-6">
                  <h2 className="text-3xl font-bubblegum text-green-600 mb-4">
                    Game Over!
                  </h2>
                  
                  <div className="bg-therapy-gray p-4 rounded-xl mb-6">
                    <h3 className="text-2xl font-bubblegum mb-4">Final Score: {score}</h3>
                    
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="bg-white p-3 rounded-lg">
                        <p className="font-medium">Correct Rhymes</p>
                        <p className="text-xl text-green-600">{gameStats.correct}</p>
                      </div>
                      <div className="bg-white p-3 rounded-lg">
                        <p className="font-medium">Incorrect Choices</p>
                        <p className="text-xl text-red-600">{gameStats.incorrect}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white p-3 rounded-lg">
                        <p className="font-medium">Time Bonuses</p>
                        <p className="text-xl text-blue-600">+{gameStats.timeBonus}</p>
                      </div>
                      <div className="bg-white p-3 rounded-lg">
                        <p className="font-medium">Completion Bonus</p>
                        <p className="text-xl text-purple-600">+{gameStats.completionBonus}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-center gap-4">
                    <Button onClick={() => {resetGame(); startGame();}} className="flex items-center gap-2">
                      <RefreshCw className="h-4 w-4" />
                      Play Again
                    </Button>
                    <Button variant="outline" onClick={exitGame} className="flex items-center gap-2">
                      <Home className="h-4 w-4" />
                      Exit Game
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2">
                      <Award className="h-5 w-5" />
                      <span className="text-lg font-bold">Score: {score}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-5 w-5" />
                      <span className="text-lg font-bold">Time: {timeLeft}s</span>
                    </div>
                    <div className="text-lg">
                      <span className="font-medium">Pair:</span> {currentRoundIndex + 1}/{rhymes.length}
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-center justify-center py-6">
                    <div className="mb-6 text-center">
                      <h2 className="text-lg text-gray-600 mb-2">What word rhymes with:</h2>
                      <div className="flex flex-col items-center gap-1 mb-6">
                        <div className="text-6xl">{currentPair?.image1}</div>
                        <div className="text-xl font-bold">{currentPair?.word1}</div>
                      </div>
                      
                      <div className="flex justify-center items-center mb-6">
                        <ArrowRight className="h-10 w-10 text-therapy-vibrant-purple" />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 max-w-xl mx-auto">
                      {options.map((option, index) => (
                        <div 
                          key={index} 
                          onClick={() => selectedOption === null && checkAnswer(index)}
                          className={`
                            p-6 rounded-xl cursor-pointer transition-all text-center
                            ${selectedOption === index 
                              ? isCorrect 
                                ? 'bg-green-100 border-2 border-green-500' 
                                : 'bg-red-100 border-2 border-red-500'
                              : selectedOption !== null && option.isCorrect
                                ? 'bg-green-100 border-2 border-green-500'
                                : 'bg-white border-2 border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                            }
                          `}
                        >
                          <div className="text-5xl mb-2">{option.image}</div>
                          <div className="text-lg font-medium">{option.word}</div>
                        </div>
                      ))}
                    </div>
                    
                    {isCorrect === true && (
                      <div className="mt-6 text-green-600 font-bold text-lg animate-bounce">
                        Great! Those words rhyme!
                      </div>
                    )}
                    
                    {isCorrect === false && (
                      <div className="mt-6 text-red-600 font-bold text-lg">
                        {difficulty === 'beginner' ? 'Try again! Those don\'t rhyme.' : 'Those words don\'t rhyme!'}
                      </div>
                    )}
                  </div>
                </>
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
                  gameId="rhyme-time"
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

export default RhymeTimeGame;
