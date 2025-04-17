
import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { GameMetadata } from '@/types';
import {
  Brain,
  Puzzle,
  MessageSquareText,
  Music,
  Sparkles,
  Lock
} from 'lucide-react';

const GameSelection: React.FC = () => {
  const games: GameMetadata[] = [
    {
      id: 'memory-match',
      name: 'Memory Match',
      description: 'Match pairs of emoji cards to test your memory',
      iconName: 'Puzzle',
      color: 'bg-therapy-purple',
      available: true
    },
    {
      id: 'word-builder',
      name: 'Word Builder',
      description: 'Drag and drop letters to form words',
      iconName: 'MessageSquareText',
      color: 'bg-therapy-blue',
      available: false
    },
    {
      id: 'sound-match',
      name: 'Sound Match',
      description: 'Match sounds with the right pictures',
      iconName: 'Music',
      color: 'bg-therapy-yellow',
      available: false
    },
    {
      id: 'rhyme-time',
      name: 'Rhyme Time',
      description: 'Find words that rhyme together',
      iconName: 'Brain',
      color: 'bg-therapy-peach',
      available: false
    },
    {
      id: 'word-scramble',
      name: 'Word Scramble',
      description: 'Unscramble the letters to form words',
      iconName: 'Sparkles',
      color: 'bg-therapy-pink',
      available: false
    }
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Puzzle':
        return <Puzzle className="h-12 w-12" />;
      case 'MessageSquareText':
        return <MessageSquareText className="h-12 w-12" />;
      case 'Music':
        return <Music className="h-12 w-12" />;
      case 'Brain':
        return <Brain className="h-12 w-12" />;
      case 'Sparkles':
        return <Sparkles className="h-12 w-12" />;
      default:
        return <Puzzle className="h-12 w-12" />;
    }
  };

  return (
    <div className="container mx-auto p-4">
      <div className="text-center mb-10 animate-fade-in">
        <h1 className="text-4xl font-bubblegum text-therapy-vibrant-purple mb-2">
          Choose a Game
        </h1>
        <p className="text-xl">Select a fun game to play and practice your emotion skills!</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
        {games.map((game) => (
          <div key={game.id} className="col-span-1">
            {game.available ? (
              <Link to={`/games/${game.id}`}>
                <Card className="game-card group h-full">
                  <CardContent className="flex flex-col items-center justify-center p-6 h-full">
                    <div className={`${game.color} p-5 rounded-full mb-4 group-hover:scale-110 transition-transform`}>
                      {getIcon(game.iconName)}
                    </div>
                    <h3 className="text-2xl font-bubblegum mb-2">{game.name}</h3>
                    <p className="text-center text-gray-600">{game.description}</p>
                    
                    <div className="mt-6 bg-gradient-to-r from-therapy-vibrant-purple to-therapy-vibrant-blue text-white py-2 px-6 rounded-lg shadow-md group-hover:shadow-lg transition-all transform group-hover:-translate-y-1">
                      Play Now
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ) : (
              <Card className="game-card h-full opacity-70">
                <CardContent className="flex flex-col items-center justify-center p-6 h-full">
                  <div className={`${game.color} bg-opacity-60 p-5 rounded-full mb-4 relative`}>
                    {getIcon(game.iconName)}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Lock className="h-6 w-6 text-gray-700" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bubblegum mb-2">{game.name}</h3>
                  <p className="text-center text-gray-500">{game.description}</p>
                  
                  <div className="mt-6 bg-gray-300 text-gray-600 py-2 px-6 rounded-lg">
                    Coming Soon
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        ))}
      </div>

      <div className="bg-therapy-yellow rounded-3xl p-6 mb-8">
        <h2 className="text-2xl font-bubblegum mb-3">Choose Your Difficulty</h2>
        <div className="flex justify-center gap-6 flex-wrap">
          <button className="bg-therapy-green hover:bg-opacity-80 transition-all py-3 px-6 rounded-xl shadow-md">
            <div className="text-lg font-bubblegum">Beginner</div>
          </button>
          <button className="bg-therapy-orange hover:bg-opacity-80 transition-all py-3 px-6 rounded-xl shadow-md">
            <div className="text-lg font-bubblegum">Intermediate</div>
          </button>
          <button className="bg-therapy-purple hover:bg-opacity-80 transition-all py-3 px-6 rounded-xl shadow-md">
            <div className="text-lg font-bubblegum">Expert</div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameSelection;
