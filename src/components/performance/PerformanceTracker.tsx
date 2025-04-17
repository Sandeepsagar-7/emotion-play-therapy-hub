
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface PerformanceData {
  date: string;
  joy: number;
  sadness: number;
  anger: number;
  surprise: number;
}

interface GameData {
  name: string;
  score: number;
}

const PerformanceTracker: React.FC = () => {
  // Mock emotion data
  const emotionData: PerformanceData[] = [
    {
      date: 'Week 1',
      joy: 65,
      sadness: 28,
      anger: 40,
      surprise: 20,
    },
    {
      date: 'Week 2',
      joy: 59,
      sadness: 48,
      anger: 30,
      surprise: 40,
    },
    {
      date: 'Week 3',
      joy: 80,
      sadness: 40,
      anger: 20,
      surprise: 30,
    },
    {
      date: 'Week 4',
      joy: 81,
      sadness: 35,
      anger: 15,
      surprise: 65,
    },
    {
      date: 'Week 5',
      joy: 85,
      sadness: 45,
      anger: 10,
      surprise: 60,
    },
  ];
  
  // Mock game performance data
  const gameData: GameData[] = [
    { name: 'Memory Match', score: 85 },
    { name: 'Word Builder', score: 65 },
    { name: 'Sound Match', score: 40 },
    { name: 'Rhyme Time', score: 72 },
    { name: 'Word Scramble', score: 60 },
  ];
  
  return (
    <div className="container mx-auto p-4">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bubblegum text-therapy-vibrant-purple mb-2">
          Your Progress
        </h1>
        <p className="text-xl">See how your emotions and game skills are improving!</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Emotion Recognition Progress</CardTitle>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={emotionData}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="joy" stroke="#FFD700" activeDot={{ r: 8 }} />
                <Line type="monotone" dataKey="sadness" stroke="#4169E1" />
                <Line type="monotone" dataKey="anger" stroke="#FF6347" />
                <Line type="monotone" dataKey="surprise" stroke="#8B5CF6" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Game Performance</CardTitle>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={gameData}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="score" name="Score" fill="#8B5CF6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="bg-therapy-green">
          <CardContent className="p-6 text-center">
            <div className="text-4xl mb-2">🎯</div>
            <h3 className="text-xl font-bubblegum mb-1">Goals Completed</h3>
            <p className="text-3xl font-bold">12</p>
          </CardContent>
        </Card>
        
        <Card className="bg-therapy-yellow">
          <CardContent className="p-6 text-center">
            <div className="text-4xl mb-2">🏆</div>
            <h3 className="text-xl font-bubblegum mb-1">Achievements</h3>
            <p className="text-3xl font-bold">8</p>
          </CardContent>
        </Card>
        
        <Card className="bg-therapy-purple">
          <CardContent className="p-6 text-center">
            <div className="text-4xl mb-2">🎮</div>
            <h3 className="text-xl font-bubblegum mb-1">Games Played</h3>
            <p className="text-3xl font-bold">24</p>
          </CardContent>
        </Card>
      </div>
      
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <h2 className="text-2xl font-bubblegum mb-4">Recent Achievements</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-therapy-peach rounded-xl p-4 text-center">
            <div className="text-3xl mb-2">⭐</div>
            <h3 className="font-medium mb-1">Memory Champion</h3>
            <p className="text-sm">Completed 10 memory games</p>
          </div>
          
          <div className="bg-therapy-blue rounded-xl p-4 text-center">
            <div className="text-3xl mb-2">🎭</div>
            <h3 className="font-medium mb-1">Emotion Expert</h3>
            <p className="text-sm">Identified all emotions correctly</p>
          </div>
          
          <div className="bg-therapy-pink rounded-xl p-4 text-center">
            <div className="text-3xl mb-2">📚</div>
            <h3 className="font-medium mb-1">Word Genius</h3>
            <p className="text-sm">Built 20 words successfully</p>
          </div>
          
          <div className="bg-therapy-gray rounded-xl p-4 text-center">
            <div className="text-3xl mb-2">🏅</div>
            <h3 className="font-medium mb-1">Perfect Score</h3>
            <p className="text-sm">Got 100% on rhyme time</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceTracker;
