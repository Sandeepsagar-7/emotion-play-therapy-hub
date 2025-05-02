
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
    name: 'Underwater Adventure',
    image: 'https://images.unsplash.com/photo-1518877593221-1f28583780b4',
    size: { rows: 4, cols: 3 }
  },
  {
    id: 2,
    name: 'Forest Animals',
    image: 'https://images.unsplash.com/photo-1439886183900-e79ec0057170',
    size: { rows: 4, cols: 3 }
  },
  {
    id: 3,
    name: 'Colorful Balloons',
    image: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329',
    size: { rows: 4, cols: 3 }
  },
  {
    id: 4,
    name: 'Mountain View',
    image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b',
    size: { rows: 4, cols: 3 }
  },
  {
    id: 5,
    name: 'Safari Adventure',
    image: 'https://images.unsplash.com/photo-1485833077593-4278bba3f11f',
    size: { rows: 4, cols: 3 }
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
    const size = currentPuzzle.size.rows * currentPuzzle.size.cols;

    for (let i = 0; i < tiles.length - 1; i++) {
      if (!tiles[i]) continue;
      for (let j = i + 1; j < tiles.length; j++) {
        if (!tiles[j]) continue;
        if (tiles[i]! > tiles[j]!) inversions++;
      }
    }

    const emptyRow = Math.floor(tiles.indexOf(null)! / currentPuzzle.size.cols);
    
    // For a grid of odd width, the puzzle is solvable if the number of inversions is even
    if (currentPuzzle.size.cols % 2 === 1) {
      return inversions % 2 === 0;
    }
    // For a grid of even width, the puzzle is solvable if:
    // - the empty square is on an even row from the bottom and the number of inversions is odd
    // - the empty square is on an odd row from the bottom and the number of inversions is even
    else {
      const emptyRowFromBottom = currentPuzzle.size.rows - emptyRow - 1;
      return (emptyRowFromBottom % 2 === 0 && inversions % 2 === 1) ||
             (emptyRowFromBottom % 2 === 1 && inversions % 2 === 0);
    }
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
        // Swap two tiles to make it solvable, but not involving the empty tile
        const emptyIndex = shuffled.indexOf(null);
        let firstIndex = 0;
        let secondIndex = 1;
        
        if (firstIndex === emptyIndex) firstIndex = 2;
        if (secondIndex === emptyIndex) secondIndex = 2;
        
        [shuffled[firstIndex], shuffled[secondIndex]] = 
          [shuffled[secondIndex], shuffled[firstIndex]];
      }

      return shuffled;
    };

    const size = currentPuzzle.size.rows * currentPuzzle.size.cols;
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

    const cols = currentPuzzle.size.cols;
    const emptyIndex = tiles.indexOf(null);
    
    if (emptyIndex === -1) return;
    
    // Check if clicked tile is adjacent to empty space
    // For a grid, a tile is adjacent if it's directly above, below, left or right
    const isAdjacent = (
      // Same row, adjacent column
      (Math.floor(index / cols) === Math.floor(emptyIndex / cols) && Math.abs(index % cols - emptyIndex % cols) === 1) ||
      // Same column, adjacent row
      (Math.abs(Math.floor(index / cols) - Math.floor(emptyIndex / cols)) === 1 && index % cols === emptyIndex % cols)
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

      <div className="puzzle-section">
        {/* Target Image Preview */}
        <motion.div 
          className="target-image"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <h3>Target Image</h3>
          <div 
            className="target-preview" 
            style={{ backgroundImage: `url(${currentPuzzle.image})` }}
          />
        </motion.div>
        
        {/* Puzzle Grid */}
        <motion.div 
          className="puzzle-container"
          style={{ 
            '--grid-cols': currentPuzzle.size.cols,
            '--grid-rows': currentPuzzle.size.rows 
          } as React.CSSProperties}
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
                backgroundSize: `${currentPuzzle.size.cols * 100}% ${currentPuzzle.size.rows * 100}%`,
                backgroundPosition: tile ? 
                  `${((tile - 1) % currentPuzzle.size.cols) * (100 / (currentPuzzle.size.cols - 1))}% ${Math.floor((tile - 1) / currentPuzzle.size.cols) * (100 / (currentPuzzle.size.rows - 1))}%` 
                  : 'center'
              }}
            />
          ))}
        </motion.div>
      </div>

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
