
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, Star, Medal, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';

const ChildDashboard: React.FC = () => {
  const { currentUser } = useAuth();
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);
  
  // Mock achievements and progress data
  const achievements = [
    { id: 'a1', title: 'Memory Master', icon: <Trophy className="h-8 w-8 text-yellow-500" />, description: 'Completed 5 memory games' },
    { id: 'a2', title: 'Emotion Explorer', icon: <Star className="h-8 w-8 text-therapy-vibrant-purple" />, description: 'Identified 10 emotions correctly' },
    { id: 'a3', title: 'Word Wizard', icon: <Medal className="h-8 w-8 text-therapy-vibrant-orange" />, description: 'Built 15 words successfully' },
  ];
  
  const recentGames = [
    { id: 'g1', name: 'Memory Match', date: '2 days ago', result: 'Great job!', score: 8, maxScore: 10 },
    { id: 'g2', name: 'Word Builder', date: '5 days ago', result: 'Amazing work!', score: 12, maxScore: 15 },
  ];
  
  const handleEmotionSelect = (emotion: string) => {
    setSelectedEmotion(emotion);
    toast.success(`You're feeling ${emotion} today!`);
    // In a real app, this would be sent to the backend
  };

  return (
    <div className="container mx-auto p-4">
      <div className="text-center mb-10 animate-fade-in">
        <h1 className="text-4xl font-bubblegum text-therapy-vibrant-purple mb-2">
          Hello, {currentUser?.name}!
        </h1>
        <p className="text-xl">Are you ready to play and learn today?</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
        <div className="col-span-full md:col-span-1 lg:col-span-2">
          <div className="bg-gradient-to-r from-therapy-purple to-therapy-blue rounded-3xl shadow-lg p-6 text-center flex flex-col items-center justify-center min-h-[200px] transform transition-all hover:scale-[1.01] animate-fade-in">
            <h2 className="text-3xl font-bubblegum mb-4">Let's Play a Game!</h2>
            <p className="text-lg mb-6">Choose a fun game to practice your emotion skills</p>
            <Link to="/games">
              <Button className="btn-child text-2xl px-10 py-6">
                Play Now
              </Button>
            </Link>
          </div>
        </div>
        
        <div className="col-span-full md:col-span-1">
          <Card className="card-child h-full">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bubblegum">Your Progress</h3>
                <Award className="h-7 w-7 text-therapy-vibrant-orange" />
              </div>
              
              <div className="space-y-3">
                {/* Progress bars would go here - simplified for now */}
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Games Played</span>
                    <span>7/10</span>
                  </div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-therapy-vibrant-purple to-therapy-vibrant-blue"
                      style={{ width: '70%' }}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Happy Faces Found</span>
                    <span>12/20</span>
                  </div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-therapy-vibrant-orange to-therapy-vibrant-pink"
                      style={{ width: '60%' }}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Level Progress</span>
                    <span>Level 3</span>
                  </div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-green-400 to-blue-400"
                      style={{ width: '30%' }}
                    ></div>
                  </div>
                </div>
                
                <Link to="/child/progress" className="block mt-4">
                  <Button variant="outline" className="w-full">
                    See All Progress
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <Card className="card-child">
          <CardContent className="p-6">
            <h3 className="text-2xl font-bubblegum mb-4">Your Achievements</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {achievements.map(achievement => (
                <div 
                  key={achievement.id}
                  className="bg-therapy-gray rounded-2xl p-4 flex flex-col items-center text-center hover:shadow-md transition-all animate-float"
                >
                  <div className="mb-2">
                    {achievement.icon}
                  </div>
                  <h4 className="font-bold mb-1">{achievement.title}</h4>
                  <p className="text-xs text-gray-600">{achievement.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        <Card className="card-child">
          <CardContent className="p-6">
            <h3 className="text-2xl font-bubblegum mb-4">Recent Games</h3>
            <div className="space-y-4">
              {recentGames.map(game => (
                <div 
                  key={game.id}
                  className="bg-therapy-gray rounded-2xl p-4 hover:shadow-md transition-all"
                >
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-bold">{game.name}</h4>
                    <span className="text-xs text-gray-500">{game.date}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-green-600 font-medium">{game.result}</span>
                    <span className="text-sm">Score: {game.score}/{game.maxScore}</span>
                  </div>
                </div>
              ))}
              <Link to="/child/history">
                <Button variant="outline" className="w-full mt-2">
                  View Game History
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bubblegum mb-3">How are you feeling today?</h2>
        <div className="flex justify-center gap-6 flex-wrap">
          <button 
            className={`p-3 hover:scale-110 transition-transform ${selectedEmotion === 'happy' ? 'bg-therapy-gray rounded-xl' : ''}`}
            onClick={() => handleEmotionSelect('happy')}
          >
            <div className="text-4xl">😀</div>
            <div className="text-sm mt-1">Happy</div>
          </button>
          <button 
            className={`p-3 hover:scale-110 transition-transform ${selectedEmotion === 'sad' ? 'bg-therapy-gray rounded-xl' : ''}`}
            onClick={() => handleEmotionSelect('sad')}
          >
            <div className="text-4xl">😢</div>
            <div className="text-sm mt-1">Sad</div>
          </button>
          <button 
            className={`p-3 hover:scale-110 transition-transform ${selectedEmotion === 'angry' ? 'bg-therapy-gray rounded-xl' : ''}`}
            onClick={() => handleEmotionSelect('angry')}
          >
            <div className="text-4xl">😠</div>
            <div className="text-sm mt-1">Angry</div>
          </button>
          <button 
            className={`p-3 hover:scale-110 transition-transform ${selectedEmotion === 'surprised' ? 'bg-therapy-gray rounded-xl' : ''}`}
            onClick={() => handleEmotionSelect('surprised')}
          >
            <div className="text-4xl">😮</div>
            <div className="text-sm mt-1">Surprised</div>
          </button>
          <button 
            className={`p-3 hover:scale-110 transition-transform ${selectedEmotion === 'confused' ? 'bg-therapy-gray rounded-xl' : ''}`}
            onClick={() => handleEmotionSelect('confused')}
          >
            <div className="text-4xl">😕</div>
            <div className="text-sm mt-1">Confused</div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChildDashboard;
