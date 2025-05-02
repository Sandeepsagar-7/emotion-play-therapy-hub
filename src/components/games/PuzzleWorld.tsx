
import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import './PuzzleWorld.css';
import { useEmotionDetection } from '@/hooks/useEmotionDetection';
import { v4 as uuidv4 } from 'uuid';
import FloatingEmojiAnimation from './FloatingEmojiAnimation';

const PUZZLES = [
  {
    id: 1,
    name: 'Forest Friends',
    image: 'https://i.pinimg.com/736x/88/95/7b/88957bd3d472ea7e417f92a9b24f0cbb.jpg',
    size: 3 // 3x3 grid
  },
  {
    id: 2,
    name: 'Ocean Adventure',
    image: 'https://i.pinimg.com/736x/d8/bb/c8/d8bbc8635fbdaafdce23e3a3306a3f84.jpg',
    size: 3
  },
  {
    id: 3,
    name: 'Space Journey',
    image: 'https://i.pinimg.com/736x/a3/c6/e0/a3c6e0e88875cadaea284c8524f8d989.jpg',
    size: 3
  },
  {
    id: 4,
    name: 'Dinosaur World',
    image: 'https://i.pinimg.com/736x/e4/6c/a9/e46ca9319687192df83fc5d4634fbf49.jpg',
    size: 3
  },
  {
    id: 5,
    name: 'Enchanted Garden',
    image: 'https://i.pinimg.com/736x/7f/fd/6e/7ffd6e11dbc62746a709c9e63f82ca6e.jpg',
    size: 3
  }
];

const PuzzleWorld: React.FC = () => {
  const navigate = useNavigate();
  const [currentPuzzle, setCurrentPuzzle] = useState(PUZZLES[0]);
  const [tiles, setTiles] = useState<Array<number | null>>([]);
  const [moves, setMoves] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [showEmoji, setShowEmoji] = useState<'happy' | 'sad' | null>(null);
  const [consecutiveSuccesses, setConsecutiveSuccesses] = useState(0);
  const [gameId] = useState(() => uuidv4());
  const [isGameActive, setIsGameActive] = useState(true);

  // Use emotion detection hook
  const { emotionLog } = useEmotionDetection({
    gameId,
    isGameActive,
    onEmotionDetected: (emotion, intensity) => {
      console.log(`Detected emotion: ${emotion} with intensity: ${intensity}`);
    }
  });

  const isSolvable = useCallback((tiles: Array<number | null>) => {
    let inversions = 0;
    const size = currentPuzzle.size;

    for (let i = 0; i < tiles.length - 1; i++) {
      if (!tiles[i]) continue;
      for (let j = i + 1; j < tiles.length; j++) {
        if (!tiles[j]) continue;
        if (tiles[i]! > tiles[j]!) inversions++;
      }
    }

    const emptyRowFromBottom = Math.floor((tiles.indexOf(null) ?? 0) / size);
    return (size % 2 === 1) ? 
      (inversions % 2 === 0) : 
      ((inversions + emptyRowFromBottom) % 2 === 0);
  }, [currentPuzzle.size]);

  const initializePuzzle = useCallback(() => {
    const shuffleTiles = (tiles: Array<number | null>) => {
      const shuffled = [...tiles];
      let currentIndex = shuffled.length;

      while (currentIndex !== 0) {
        const randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;

        [shuffled[currentIndex], shuffled[randomIndex]] = 
          [shuffled[randomIndex], shuffled[currentIndex]];
      }

      // Ensure puzzle is solvable
      if (!isSolvable(shuffled)) {
        const lastIndex = shuffled.length - 1;
        if (lastIndex >= 2) {
          [shuffled[lastIndex - 1], shuffled[lastIndex - 2]] = 
            [shuffled[lastIndex - 2], shuffled[lastIndex - 1]];
        }
      }

      return shuffled;
    };

    const size = currentPuzzle.size * currentPuzzle.size;
    const newTiles = Array.from({ length: size - 1 }, (_, i) => i + 1);
    newTiles.push(null); // Empty tile
    
    const shuffledTiles = shuffleTiles(newTiles);
    setTiles(shuffledTiles);
    setMoves(0);
    setIsComplete(false);
    setConsecutiveSuccesses(0);
  }, [currentPuzzle, isSolvable]);

  useEffect(() => {
    initializePuzzle();
    
    // Start emotion detection when game loads
    setIsGameActive(true);
    
    return () => {
      // Stop emotion detection when component unmounts
      setIsGameActive(false);
    };
  }, [currentPuzzle, initializePuzzle]);

  const handleTileClick = (index: number) => {
    if (isComplete) return;

    const size = currentPuzzle.size;
    const emptyIndex = tiles.indexOf(null);
    
    if (emptyIndex === -1) return;
    
    // Check if clicked tile is adjacent to empty space
    const isAdjacent = (
      (Math.abs(index - emptyIndex) === 1 && Math.floor(index / size) === Math.floor(emptyIndex / size)) ||
      Math.abs(index - emptyIndex) === size
    );

    if (isAdjacent) {
      const newTiles = [...tiles];
      [newTiles[index], newTiles[emptyIndex]] = [newTiles[emptyIndex], newTiles[index]];
      setTiles(newTiles);
      setMoves(moves + 1);

      // Check if the move was "good" (brings closer to solution)
      const isBetterMove = index > emptyIndex; // This is a simplistic heuristic
      
      if (isBetterMove) {
        setConsecutiveSuccesses(prev => {
          const newCount = prev + 1;
          if (newCount >= 3) {
            setShowEmoji('happy');
            return 0; // Reset after showing emoji
          }
          return newCount;
        });
      } else {
        setConsecutiveSuccesses(0);
        if (moves % 5 === 0) { // Show sad emoji occasionally for wrong moves
          setShowEmoji('sad');
        }
      }

      // Check if puzzle is complete
      const isComplete = newTiles.every((tile, index) => 
        tile === null ? index === newTiles.length - 1 : tile === index + 1
      );
      
      if (isComplete) {
        setIsComplete(true);
        setShowEmoji('happy');
      }
    }
  };

  return (
    <div className="puzzle-world">
      {showEmoji && (
        <FloatingEmojiAnimation
          type={showEmoji}
          count={8}
          duration={2000}
          onComplete={() => setShowEmoji(null)}
        />
      )}
      
      <motion.button
        className="back-button"
        onClick={() => navigate('/games')}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        ← Back to Games
      </motion.button>

      <div className="game-header">
        <h1>Puzzle World</h1>
        <div className="game-info">
          <span className="moves">Moves: {moves}</span>
          <button className="reset-btn" onClick={initializePuzzle}>
            Reset Puzzle
          </button>
        </div>
      </div>

      <div className="puzzle-selector">
        {PUZZLES.map(puzzle => (
          <motion.button
            key={puzzle.id}
            className={`puzzle-btn ${currentPuzzle.id === puzzle.id ? 'active' : ''}`}
            onClick={() => setCurrentPuzzle(puzzle)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {puzzle.name}
          </motion.button>
        ))}
      </div>

      <motion.div 
        className="puzzle-container"
        style={{ '--grid-size': currentPuzzle.size } as React.CSSProperties}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        {tiles.map((tile, index) => (
          <motion.div
            key={index}
            className={`puzzle-tile ${!tile ? 'empty' : ''}`}
            onClick={() => handleTileClick(index)}
            whileHover={{ scale: tile ? 1.05 : 1 }}
            whileTap={{ scale: tile ? 0.95 : 1 }}
            style={{
              backgroundImage: tile ? `url(${currentPuzzle.image})` : 'none',
              backgroundSize: `${currentPuzzle.size * 100}%`,
              backgroundPosition: tile ? 
                `${((tile - 1) % currentPuzzle.size) * -100}% ${Math.floor((tile - 1) / currentPuzzle.size) * -100}%` 
                : 'center'
            }}
          >
            {tile}
          </motion.div>
        ))}
      </motion.div>

      {isComplete && (
        <motion.div 
          className="victory-screen"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
        >
          <h2>Congratulations! 🎉</h2>
          <p>You solved the puzzle in {moves} moves!</p>
          <motion.button
            className="next-puzzle-btn"
            onClick={() => {
              const nextIndex = (PUZZLES.findIndex(p => p.id === currentPuzzle.id) + 1) % PUZZLES.length;
              setCurrentPuzzle(PUZZLES[nextIndex]);
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Next Puzzle
          </motion.button>
        </motion.div>
      )}
    </div>
  );
};

export default PuzzleWorld;
