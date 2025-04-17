
import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Trophy, Star, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ChildHistory = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  
  // Mock game history data
  const gameHistory = [
    {
      id: 'g1',
      name: 'Memory Match',
      date: 'April 15, 2023',
      time: '3:00 PM',
      score: 8,
      maxScore: 10,
      difficulty: 'Beginner',
      duration: '15 minutes',
      emotions: ['Joy', 'Surprise']
    },
    {
      id: 'g2',
      name: 'Word Builder',
      date: 'April 12, 2023',
      time: '2:30 PM',
      score: 12,
      maxScore: 15,
      difficulty: 'Beginner',
      duration: '20 minutes',
      emotions: ['Focus', 'Frustration', 'Joy']
    },
    {
      id: 'g3',
      name: 'Memory Match',
      date: 'April 8, 2023',
      time: '4:15 PM',
      score: 7,
      maxScore: 10,
      difficulty: 'Beginner',
      duration: '12 minutes',
      emotions: ['Joy', 'Confusion']
    }
  ];
  
  // Mock achievements data
  const achievements = [
    {
      id: 'a1',
      title: 'Memory Master',
      date: 'April 15, 2023',
      description: 'Completed 5 memory games',
      icon: <Trophy className="h-8 w-8 text-yellow-500" />
    },
    {
      id: 'a2',
      title: 'Emotion Explorer',
      date: 'April 10, 2023',
      description: 'Identified 10 emotions correctly',
      icon: <Star className="h-8 w-8 text-therapy-vibrant-purple" />
    }
  ];

  return (
    <div className="container mx-auto p-4 space-y-8">
      <div className="flex items-center mb-4">
        <Button variant="ghost" className="mr-2" onClick={() => navigate('/child')}>
          <ArrowLeft size={18} />
        </Button>
        <h1 className="text-3xl font-bubblegum text-therapy-vibrant-purple">
          {currentUser?.name}'s Game History
        </h1>
      </div>
      
      <Tabs defaultValue="games">
        <TabsList className="mb-6">
          <TabsTrigger value="games">Games Played</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
        </TabsList>
        
        <TabsContent value="games">
          <div className="space-y-6">
            {gameHistory.map(game => (
              <Card key={game.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row justify-between">
                    <div>
                      <h2 className="text-xl font-bubblegum">{game.name}</h2>
                      <p className="text-gray-500">
                        {game.date} at {game.time}
                      </p>
                    </div>
                    
                    <div className="mt-3 md:mt-0 text-right">
                      <div className="text-xl font-bold">
                        Score: {game.score}/{game.maxScore}
                      </div>
                      <p className="text-sm text-gray-500">
                        {game.difficulty} • {game.duration}
                      </p>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-sm mb-2">Emotions detected:</p>
                    <div className="flex flex-wrap gap-2">
                      {game.emotions.map((emotion, idx) => (
                        <span 
                          key={idx}
                          className="px-2 py-1 bg-therapy-gray text-sm rounded-full"
                        >
                          {emotion}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mt-4 flex justify-end">
                    <Button variant="outline" size="sm">View Details</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            <div className="text-center">
              <Button variant="outline">Load More</Button>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="achievements">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map(achievement => (
              <Card key={achievement.id} className="overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-2 bg-gradient-to-r from-therapy-vibrant-purple to-therapy-vibrant-blue"></div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-therapy-gray rounded-full">
                      {achievement.icon}
                    </div>
                    <div>
                      <h3 className="font-bubblegum text-lg">{achievement.title}</h3>
                      <p className="text-gray-500 text-sm">{achievement.date}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-gray-600">
                    {achievement.description}
                  </p>
                </CardContent>
              </Card>
            ))}
            
            {/* Locked achievement example */}
            <Card className="overflow-hidden border-dashed opacity-60">
              <div className="h-2 bg-gray-200"></div>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-therapy-gray rounded-full opacity-50">
                    <Trophy className="h-8 w-8 text-gray-400" />
                  </div>
                  <div>
                    <h3 className="font-bubblegum text-lg">Word Wizard</h3>
                    <p className="text-gray-500 text-sm">Locked</p>
                  </div>
                </div>
                <p className="mt-4 text-gray-600">
                  Build 15 words successfully to unlock
                </p>
                <div className="mt-4">
                  <div className="h-2 bg-gray-200 rounded-full">
                    <div className="h-full bg-green-500 rounded-full" style={{ width: '60%' }}></div>
                  </div>
                  <p className="text-right text-xs mt-1 text-gray-500">9/15 complete</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ChildHistory;
