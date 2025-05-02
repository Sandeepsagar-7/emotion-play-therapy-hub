
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface FloatingEmojiAnimationProps {
  type: 'happy' | 'sad';
  count?: number;
  duration?: number;
  onComplete?: () => void;
}

const FloatingEmojiAnimation: React.FC<FloatingEmojiAnimationProps> = ({
  type,
  count = 8,
  duration = 2000,
  onComplete
}) => {
  const [emojis, setEmojis] = useState<JSX.Element[]>([]);

  useEffect(() => {
    // Create the emoji elements
    const newEmojis = Array(count)
      .fill(0)
      .map((_, i) => {
        const emoji = type === 'happy' 
          ? ['😄', '😊', '🎉', '✨', '👍', '🌟'][Math.floor(Math.random() * 6)]
          : ['😢', '😔', '💔', '😞', '👎', '🌧️'][Math.floor(Math.random() * 6)];
        
        const x = Math.random() * 100 - 50; // -50 to 50
        const y = Math.random() * -100 - 20; // -120 to -20 (upward)
        const delay = Math.random() * 0.5;
        const scale = 0.5 + Math.random() * 1;
        
        return (
          <motion.div
            key={i}
            className="absolute text-3xl pointer-events-none"
            initial={{ opacity: 0, scale: 0.1, x: 0, y: 0 }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0.1, scale, 0],
              x: [0, x],
              y: [0, y]
            }}
            transition={{
              duration: duration / 1000,
              delay,
              ease: "easeOut"
            }}
            onAnimationComplete={i === 0 ? onComplete : undefined}
          >
            {emoji}
          </motion.div>
        );
      });
    
    setEmojis(newEmojis);
  }, [type, count, duration, onComplete]);

  return (
    <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-50">
      {emojis}
    </div>
  );
};

export default FloatingEmojiAnimation;
