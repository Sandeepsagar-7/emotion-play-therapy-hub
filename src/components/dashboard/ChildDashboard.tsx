
import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Link } from 'react-router-dom';
import { GameMetadata } from '@/types';
import { Puzzle, Brain } from 'lucide-react';

const ChildDashboard = () => {
  const { user, isAuthenticated } = useAuth();
  const [recentGames, setRecentGames] = useState<GameMetadata[]>([]);
  
  useEffect(() => {
    if (isAuthenticated && user) {
      // In a real app, this would fetch data from an API
      setRecentGames([
        {
          id: 'memory-match',
          name: 'Memory Match',
          description: 'Match pairs of emotion cards',
          iconName: 'Puzzle',
          color: 'bg-therapy-purple',
          available: true
        },
        {
          id: 'sound-match',
          name: 'Sound Match',
          description: 'Match sounds with pictures',
          iconName: 'Music',
          color: 'bg-therapy-yellow',
          available: true
        },
      ]);
    }
  }, [isAuthenticated, user]);
  
  if (!user) {
    return <div>Loading...</div>;
  }
  
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bubblegum text-therapy-vibrant-purple mb-6">
        Welcome, {user.name}!
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-bubblegum mb-4 flex items-center">
              <Puzzle className="mr-2 h-5 w-5" />
              Your Progress
            </h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span>Memory Games</span>
                  <span>75%</span>
                </div>
                <Progress value={75} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>Word Games</span>
                  <span>45%</span>
                </div>
                <Progress value={45} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>Sound Games</span>
                  <span>60%</span>
                </div>
                <Progress value={60} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-bubblegum mb-4 flex items-center">
              <Brain className="mr-2 h-5 w-5" />
              Today's Goals
            </h2>
            <ul className="space-y-2">
              <li className="flex items-center">
                <input type="checkbox" className="mr-2" />
                <span>Play 2 memory games</span>
              </li>
              <li className="flex items-center">
                <input type="checkbox" className="mr-2" />
                <span>Complete 1 word game</span>
              </li>
              <li className="flex items-center">
                <input type="checkbox" className="mr-2" />
                <span>Try a sound matching game</span>
              </li>
            </ul>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-bubblegum mb-4">Recent Achievements</h2>
            <div className="flex flex-wrap gap-2">
              <div className="bg-therapy-vibrant-purple text-white rounded-full px-3 py-1 text-sm">
                Memory Master
              </div>
              <div className="bg-therapy-vibrant-blue text-white rounded-full px-3 py-1 text-sm">
                Word Wizard
              </div>
              <div className="bg-therapy-gray text-gray-700 rounded-full px-3 py-1 text-sm">
                Sound Explorer
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <h2 className="text-2xl font-bubblegum text-therapy-vibrant-blue mb-4">
        Recent Games
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-8">
        {recentGames.map((game) => (
          <Link key={game.id} to={`/games/${game.id}`}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
              <CardContent className="p-6 flex items-center">
                <div className={`${game.color} p-3 rounded-full mr-4`}>
                  {game.iconName === 'Puzzle' ? (
                    <Puzzle className="h-6 w-6" />
                  ) : (
                    <Brain className="h-6 w-6" />
                  )}
                </div>
                <div>
                  <h3 className="font-bubblegum text-lg">{game.name}</h3>
                  <p className="text-sm text-gray-600">{game.description}</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
      
      <h2 className="text-2xl font-bubblegum text-therapy-vibrant-blue mb-4">
        All Games
      </h2>
      
      <div className="bg-therapy-yellow rounded-xl p-6 text-center">
        <h3 className="text-xl font-bubblegum mb-3">Ready to play?</h3>
        <p className="mb-4">Choose from our collection of fun learning games!</p>
        <Link 
          to="/games" 
          className="bg-therapy-vibrant-purple text-white px-6 py-3 rounded-lg inline-block hover:bg-therapy-vibrant-purple/90 transition-colors"
        >
          Go to Games
        </Link>
      </div>
    </div>
  );
};

export default ChildDashboard;
