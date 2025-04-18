
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { GameType } from '@/types';
import { Calendar, ChevronDown, Clock, BarChart } from 'lucide-react';

const ChildHistory: React.FC = () => {
  const { user } = useAuth();
  const [selectedGame, setSelectedGame] = useState<GameType | 'all'>('all');
  const [history, setHistory] = useState<any[]>([]);
  
  // Mock history data - in a real app, this would come from an API
  useEffect(() => {
    // Simulate loading data
    const mockHistory = [
      {
        id: 'session-1',
        gameType: 'memory-match',
        date: '2025-04-15',
        score: 85,
        duration: 12, // minutes
        level: 'beginner',
        emotions: ['joy', 'surprise', 'focus'] 
      },
      {
        id: 'session-2',
        gameType: 'word-builder',
        date: '2025-04-14',
        score: 90,
        duration: 10, // minutes
        level: 'intermediate',
        emotions: ['concentration', 'joy', 'frustration']
      },
      {
        id: 'session-3',
        gameType: 'sound-match',
        date: '2025-04-13',
        score: 70,
        duration: 15, // minutes
        level: 'beginner',
        emotions: ['confusion', 'frustration', 'joy']
      },
      {
        id: 'session-4',
        gameType: 'memory-match',
        date: '2025-04-12',
        score: 80,
        duration: 8, // minutes
        level: 'beginner',
        emotions: ['concentration', 'joy']
      },
      {
        id: 'session-5',
        gameType: 'rhyme-time',
        date: '2025-04-11',
        score: 95,
        duration: 14, // minutes
        level: 'intermediate',
        emotions: ['joy', 'excitement']
      }
    ];
    
    setHistory(mockHistory);
  }, []);
  
  // Filter history by selected game
  const filteredHistory = selectedGame === 'all' 
    ? history
    : history.filter(session => session.gameType === selectedGame);
  
  // Calculate stats
  const totalSessions = filteredHistory.length;
  const avgScore = totalSessions > 0 
    ? Math.round(filteredHistory.reduce((sum, session) => sum + session.score, 0) / totalSessions) 
    : 0;
  const totalTime = filteredHistory.reduce((sum, session) => sum + session.duration, 0);
  
  // Get emotion colors
  const getEmotionColor = (emotion: string) => {
    switch(emotion) {
      case 'joy':
        return 'bg-yellow-400';
      case 'frustration':
        return 'bg-red-400';
      case 'concentration':
        return 'bg-blue-400';
      case 'confusion':
        return 'bg-purple-400';
      case 'surprise':
        return 'bg-green-400';
      case 'excitement':
        return 'bg-pink-400';
      case 'focus':
        return 'bg-indigo-400';
      default:
        return 'bg-gray-400';
    }
  };
  
  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  if (!user) {
    return <div>Loading...</div>;
  }
  
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bubblegum text-therapy-vibrant-purple mb-6">
        My Game History
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium">Total Sessions</h2>
              <Calendar className="h-5 w-5 text-therapy-vibrant-purple" />
            </div>
            <p className="text-3xl font-bold mt-2">{totalSessions}</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium">Average Score</h2>
              <BarChart className="h-5 w-5 text-therapy-vibrant-blue" />
            </div>
            <p className="text-3xl font-bold mt-2">{avgScore}/100</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium">Total Time</h2>
              <Clock className="h-5 w-5 text-therapy-vibrant-green" />
            </div>
            <p className="text-3xl font-bold mt-2">{totalTime} mins</p>
          </CardContent>
        </Card>
      </div>
      
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bubblegum text-therapy-vibrant-blue">
          Session History
        </h2>
        
        <div className="relative">
          <select
            value={selectedGame}
            onChange={(e) => setSelectedGame(e.target.value as GameType | 'all')}
            className="appearance-none bg-white border border-gray-300 rounded-lg py-2 px-4 pr-8"
          >
            <option value="all">All Games</option>
            <option value="memory-match">Memory Match</option>
            <option value="word-builder">Word Builder</option>
            <option value="sound-match">Sound Match</option>
            <option value="rhyme-time">Rhyme Time</option>
            <option value="word-scramble">Word Scramble</option>
            <option value="spell-bee">Spell Bee</option>
          </select>
          <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 pointer-events-none text-gray-500" />
        </div>
      </div>
      
      {filteredHistory.length > 0 ? (
        <div className="space-y-4 mb-8">
          {filteredHistory.map((session) => (
            <Card key={session.id}>
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
                  <div>
                    <h3 className="text-lg font-medium capitalize">
                      {session.gameType.replace(/-/g, ' ')}
                    </h3>
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="h-4 w-4 mr-1" />
                      {formatDate(session.date)} 
                      <span className="mx-2">•</span>
                      <Clock className="h-4 w-4 mr-1" />
                      {session.duration} mins
                      <span className="mx-2">•</span>
                      <span className="capitalize">{session.level}</span>
                    </div>
                  </div>
                  <div className="mt-2 sm:mt-0">
                    <div className="inline-flex items-center px-3 py-1 bg-therapy-gray rounded-full">
                      <span className="text-sm font-medium">Score: {session.score}</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-3">
                  <p className="text-sm text-gray-600 mb-1">Emotions detected:</p>
                  <div className="flex flex-wrap gap-2">
                    {session.emotions.map((emotion: string, index: number) => (
                      <span 
                        key={index} 
                        className={`px-2 py-1 rounded-full text-xs text-white ${getEmotionColor(emotion)}`}
                      >
                        {emotion}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="mt-3 flex justify-end">
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="mb-8">
          <CardContent className="p-6 text-center">
            <p className="text-gray-500">No game sessions found.</p>
          </CardContent>
        </Card>
      )}
      
      <div className="bg-therapy-yellow rounded-xl p-6 text-center">
        <h3 className="text-xl font-bubblegum mb-3">Ready to play more?</h3>
        <p className="mb-4">Check out our collection of fun learning games!</p>
        <Button>
          Go to Games
        </Button>
      </div>
    </div>
  );
};

export default ChildHistory;
