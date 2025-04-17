
import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { AreaChart, Badge } from 'lucide-react';
import { Link } from 'react-router-dom';

const TherapistDashboard: React.FC = () => {
  const { currentUser } = useAuth();
  const therapist = currentUser as any; // Cast to access children array

  // Mock data
  const recentSessions = [
    { id: 's1', childName: 'Alex', date: '2023-04-15', gameType: 'memory-match', emotions: ['joy', 'surprise'] },
    { id: 's2', childName: 'Jamie', date: '2023-04-14', gameType: 'word-builder', emotions: ['focus', 'frustration', 'joy'] },
    { id: 's3', childName: 'Alex', date: '2023-04-13', gameType: 'memory-match', emotions: ['confusion', 'joy'] },
  ];

  const upcomingSessions = [
    { id: 'u1', childName: 'Jamie', date: '2023-04-18', time: '3:00 PM' },
    { id: 'u2', childName: 'Alex', date: '2023-04-20', time: '2:30 PM' },
  ];

  return (
    <div className="container mx-auto p-4 space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Therapist Dashboard</h1>
        <Button>
          Schedule Session
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Children</CardTitle>
            <CardDescription>Assigned children and progress</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {therapist.children?.map((child: any) => (
                <div key={child.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden">
                      <img 
                        src={child.avatarUrl} 
                        alt={child.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-medium">{child.name}</p>
                      <p className="text-xs text-gray-500">Age: {child.age}</p>
                    </div>
                  </div>
                  <Link to={`/therapist/child/${child.id}`}>
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                  </Link>
                </div>
              ))}
              
              <Button variant="outline" className="w-full mt-4" size="sm">
                Add Child
              </Button>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Recent Sessions</CardTitle>
            <CardDescription>Last therapy sessions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentSessions.map(session => (
                <div key={session.id} className="border-b pb-3 last:border-0">
                  <div className="flex justify-between items-center">
                    <p className="font-medium">{session.childName}</p>
                    <span className="text-xs text-gray-500">{session.date}</span>
                  </div>
                  <p className="text-sm capitalize">{session.gameType.replace('-', ' ')}</p>
                  <div className="flex gap-1 mt-1">
                    {session.emotions.map((emotion, idx) => (
                      <span 
                        key={idx} 
                        className="text-xs px-2 py-0.5 bg-therapy-gray rounded-full capitalize"
                      >
                        {emotion}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
              <Link to="/therapist/sessions">
                <Button variant="ghost" className="w-full" size="sm">
                  View All Sessions
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Upcoming Sessions</CardTitle>
            <CardDescription>Scheduled therapy sessions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingSessions.map(session => (
                <div key={session.id} className="border-b pb-3 last:border-0">
                  <div className="flex justify-between items-center">
                    <p className="font-medium">{session.childName}</p>
                    <Button variant="ghost" size="sm">
                      Start
                    </Button>
                  </div>
                  <div className="flex space-x-2 text-sm text-gray-500">
                    <span>{session.date}</span>
                    <span>•</span>
                    <span>{session.time}</span>
                  </div>
                </div>
              ))}
              <Link to="/therapist/schedule">
                <Button variant="outline" className="w-full" size="sm">
                  View Schedule
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AreaChart className="h-5 w-5" />
              Emotion Progress
            </CardTitle>
            <CardDescription>
              Emotional development across sessions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">Joy Recognition</span>
                  <span className="text-sm text-gray-500">75%</span>
                </div>
                <Progress value={75} className="h-2" />
              </div>
              
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">Anger Management</span>
                  <span className="text-sm text-gray-500">60%</span>
                </div>
                <Progress value={60} className="h-2" />
              </div>
              
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">Surprise Response</span>
                  <span className="text-sm text-gray-500">82%</span>
                </div>
                <Progress value={82} className="h-2" />
              </div>
              
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">Fear Recognition</span>
                  <span className="text-sm text-gray-500">45%</span>
                </div>
                <Progress value={45} className="h-2" />
              </div>
              
              <Link to="/therapist/reports">
                <Button variant="outline" className="w-full mt-2">
                  Detailed Reports
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Badge className="h-5 w-5" />
              Game Usage Statistics
            </CardTitle>
            <CardDescription>
              Most effective games and engagement stats
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">Memory Match</span>
                  <span className="text-sm text-gray-500">43%</span>
                </div>
                <Progress value={43} className="h-2" />
              </div>
              
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">Word Builder</span>
                  <span className="text-sm text-gray-500">28%</span>
                </div>
                <Progress value={28} className="h-2" />
              </div>
              
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">Sound Match</span>
                  <span className="text-sm text-gray-500">15%</span>
                </div>
                <Progress value={15} className="h-2" />
              </div>
              
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">Rhyme Time</span>
                  <span className="text-sm text-gray-500">10%</span>
                </div>
                <Progress value={10} className="h-2" />
              </div>
              
              <Link to="/therapist/game-stats">
                <Button variant="outline" className="w-full mt-2">
                  Full Statistics
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TherapistDashboard;
