
import React, { useState, useEffect, ChangeEvent } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Child, GameSession, EmotionData } from '@/types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { BookOpen, Clock, Calendar, Award, ArrowLeft } from 'lucide-react';

const TherapistChildView: React.FC = () => {
  const { childId } = useParams<{ childId: string }>();
  const { getChildById, updateChildData } = useAuth();
  const [child, setChild] = useState<Child | null>(null);
  const [loading, setLoading] = useState(true);
  const [sessions, setSessions] = useState<GameSession[]>([]);
  const [notes, setNotes] = useState('');
  const [goals, setGoals] = useState('');
  const [emotionData, setEmotionData] = useState<EmotionData[]>([]);

  useEffect(() => {
    if (childId) {
      const childData = getChildById(childId);
      if (childData) {
        setChild(childData);
        
        // Initialize notes and goals if stored
        setNotes(childData.notes || '');
        setGoals(childData.goals || '');
      }
    }
    setLoading(false);
  }, [childId, getChildById]);

  useEffect(() => {
    // In a real app, this would fetch sessions from the backend
    if (child) {
      // For now, using empty array since we don't want dummy data
      setSessions([]);
      setEmotionData([]);
    }
  }, [child]);

  const handleSaveNotes = () => {
    if (child && childId) {
      updateChildData(childId, { ...child, notes });
    }
  };

  const handleSaveGoals = () => {
    if (child && childId) {
      updateChildData(childId, { ...child, goals });
    }
  };

  if (loading) {
    return <div className="container mx-auto p-4">Loading child data...</div>;
  }

  if (!child) {
    return (
      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Child not found</h1>
        <p>The child you're looking for doesn't exist.</p>
        <Link to="/therapist">
          <Button className="mt-4">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <div className="mb-6">
        <Link to="/therapist">
          <Button variant="outline" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
          </Button>
        </Link>
        <h1 className="text-3xl font-bold">{child.name}'s Profile</h1>
        <p className="text-gray-500">Age: {child.age || 'Not specified'}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" /> Progress Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                {emotionData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={emotionData}
                      margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="timestamp" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="intensity" stroke="#8884d8" />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <p className="mb-2 text-gray-500">No emotion data recorded yet</p>
                    <p className="text-sm text-gray-400">
                      Data will appear when {child.name} completes game sessions with emotion detection
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" /> Therapeutic Goals
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                id="goals"
                placeholder="Enter therapeutic goals for this child"
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                className="mb-4"
              />
              <Button onClick={handleSaveGoals}>Save Goals</Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" /> Recent Sessions
              </CardTitle>
            </CardHeader>
            <CardContent>
              {sessions.length > 0 ? (
                <div className="space-y-4">
                  {sessions.map((session) => (
                    <div key={session.id} className="border rounded-lg p-3">
                      <div className="flex justify-between">
                        <div className="font-medium">{session.gameType.replace('-', ' ')}</div>
                        <div className="text-sm text-gray-500">
                          {new Date(session.startTime).toLocaleDateString()}
                        </div>
                      </div>
                      <div className="grid grid-cols-3 mt-2">
                        <div className="text-sm">
                          <span className="text-gray-500">Score:</span> {session.score}
                        </div>
                        <div className="text-sm">
                          <span className="text-gray-500">Difficulty:</span>{' '}
                          {session.difficulty}
                        </div>
                        <div className="text-sm">
                          <span className="text-gray-500">Duration:</span>{' '}
                          {session.endTime
                            ? `${Math.round(
                                (new Date(session.endTime).getTime() -
                                  new Date(session.startTime).getTime()) /
                                  (1000 * 60)
                              )} mins`
                            : 'In progress'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  No sessions recorded yet. Sessions will appear when {child.name} plays games.
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" /> Session Notes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                id="notes"
                placeholder="Enter notes about this child's progress"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mb-4"
              />
              <Button onClick={handleSaveNotes}>Save Notes</Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Game Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              {sessions.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={[
                      { name: 'Memory Match', score: 0 },
                      { name: 'Word Scramble', score: 0 },
                      { name: 'Sound Match', score: 0 },
                      { name: 'Spell Bee', score: 0 },
                      { name: 'Word Play', score: 0 },
                      { name: 'Rhyme Time', score: 0 }
                    ].map(game => {
                      const relevantSessions = sessions.filter(s => 
                        s.gameType.toLowerCase().includes(game.name.toLowerCase().replace(' ', '-'))
                      );
                      
                      if (relevantSessions.length > 0) {
                        const totalScore = relevantSessions.reduce((sum, s) => sum + (s.score || 0), 0);
                        return {
                          ...game,
                          score: Math.round(totalScore / relevantSessions.length)
                        };
                      }
                      return game;
                    })}
                    margin={{ top: 5, right: 20, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="score" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <p className="mb-2 text-gray-500">No game data recorded yet</p>
                  <p className="text-sm text-gray-400">
                    Data will appear when {child.name} plays games
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end">
        <Link to={`/therapist/schedule/${childId}`}>
          <Button>Schedule Sessions</Button>
        </Link>
      </div>
    </div>
  );
};

export default TherapistChildView;
