
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar as CalendarIcon, Clock, Plus } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';
import { GameType, ScheduledSession } from '@/types';

const TherapistSchedule = () => {
  const { getChildren } = useAuth();
  const children = getChildren();
  
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [isNewSessionOpen, setIsNewSessionOpen] = useState(false);
  const [scheduledSessions, setScheduledSessions] = useState<ScheduledSession[]>([]);
  
  // Form state
  const [selectedChild, setSelectedChild] = useState<string>("");
  const [selectedGame, setSelectedGame] = useState<GameType | "">("");
  const [difficulty, setDifficulty] = useState<string>("");
  const [sessionDate, setSessionDate] = useState<string>("");
  const [sessionTime, setSessionTime] = useState<string>("");
  const [duration, setDuration] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleScheduleSession = () => {
    if (!selectedChild || !selectedGame || !difficulty || !sessionDate || !sessionTime || !duration) {
      toast.error("Please fill all required fields");
      return;
    }
    
    setIsSubmitting(true);
    
    const selectedChildData = children.find(child => child.id === selectedChild);
    if (!selectedChildData) {
      toast.error("Selected child not found");
      setIsSubmitting(false);
      return;
    }
    
    // Calculate end time based on duration
    const [hours, minutes] = sessionTime.split(':').map(Number);
    const startTime = new Date();
    startTime.setHours(hours, minutes);
    
    const endTime = new Date(startTime);
    endTime.setMinutes(endTime.getMinutes() + parseInt(duration));
    
    const endTimeString = `${endTime.getHours().toString().padStart(2, '0')}:${endTime.getMinutes().toString().padStart(2, '0')}`;
    
    // Create new session
    const newSession: ScheduledSession = {
      id: `session_${Date.now()}`,
      childId: selectedChild,
      childName: selectedChildData.name,
      date: sessionDate,
      timeStart: sessionTime,
      timeEnd: endTimeString,
      gameType: selectedGame as GameType,
      difficulty: difficulty as 'beginner' | 'intermediate' | 'expert',
      notes: notes,
      completed: false
    };
    
    // In a real app, you would save this to your database
    // For now, we'll just add it to our local state
    setScheduledSessions([...scheduledSessions, newSession]);
    
    // Reset form and close dialog
    resetForm();
    setIsNewSessionOpen(false);
    setIsSubmitting(false);
    toast.success("Session scheduled successfully!");
  };
  
  const resetForm = () => {
    setSelectedChild("");
    setSelectedGame("");
    setDifficulty("");
    setSessionDate("");
    setSessionTime("");
    setDuration("");
    setNotes("");
  };

  // Get today's scheduled sessions
  const todaysSessions = scheduledSessions.filter(session => {
    if (!date) return false;
    const sessionDate = new Date(session.date);
    return (
      sessionDate.getDate() === date.getDate() &&
      sessionDate.getMonth() === date.getMonth() &&
      sessionDate.getFullYear() === date.getFullYear()
    );
  });

  return (
    <div className="container mx-auto p-4 space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Schedule</h1>
        <Button onClick={() => setIsNewSessionOpen(true)}>
          <Plus size={16} className="mr-2" />
          New Session
        </Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Calendar</CardTitle>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border"
            />
            
            <div className="mt-6">
              <h3 className="font-medium mb-2">Today's Schedule</h3>
              
              {todaysSessions.length > 0 ? (
                <div className="space-y-3">
                  {todaysSessions.map(session => (
                    <div key={session.id} className="border rounded-md p-3">
                      <div className="flex justify-between">
                        <h4 className="font-medium">{session.childName}</h4>
                        <span className="text-sm text-gray-500">{session.date}</span>
                      </div>
                      <div className="flex items-center text-sm mt-1">
                        <Clock size={14} className="mr-1" />
                        <span>{session.timeStart} - {session.timeEnd}</span>
                      </div>
                      <p className="text-sm mt-1">{session.gameType.replace('-', ' ')}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm">No sessions scheduled for today</p>
              )}
            </div>
          </CardContent>
        </Card>
        
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Upcoming Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            {scheduledSessions.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {scheduledSessions.map(session => (
                  <div key={session.id} className="border rounded-lg p-4 hover:shadow-sm transition-shadow">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium text-lg">{session.childName}</h3>
                        <div className="flex items-center text-gray-500 mt-1">
                          <CalendarIcon size={14} className="mr-1" />
                          <span className="text-sm">{session.date}</span>
                        </div>
                        <div className="flex items-center text-gray-500 mt-1">
                          <Clock size={14} className="mr-1" />
                          <span className="text-sm">{session.timeStart} - {session.timeEnd}</span>
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-2">
                        <Button size="sm" variant="default">Start</Button>
                        <Button size="sm" variant="outline">Edit</Button>
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t">
                      <p className="text-sm font-medium">Game: {session.gameType.replace('-', ' ')}</p>
                      <p className="text-sm text-gray-500 mt-1">Difficulty: {session.difficulty}</p>
                      {session.notes && (
                        <p className="text-sm text-gray-500 mt-1">Notes: {session.notes}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 text-gray-500">
                <p>No upcoming sessions scheduled.</p>
                <p className="mt-2">Click "New Session" to schedule a therapy session.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      
      {/* New Session Dialog */}
      <Dialog open={isNewSessionOpen} onOpenChange={setIsNewSessionOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Schedule New Session</DialogTitle>
            <DialogDescription>
              Create a scheduled therapy session for a child.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="child">Child</Label>
              <Select value={selectedChild} onValueChange={setSelectedChild}>
                <SelectTrigger id="child">
                  <SelectValue placeholder="Select child" />
                </SelectTrigger>
                <SelectContent>
                  {children.map(child => (
                    <SelectItem key={child.id} value={child.id}>{child.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="game-type">Game Type</Label>
              <Select value={selectedGame} onValueChange={(value) => setSelectedGame(value as GameType)}>
                <SelectTrigger id="game-type">
                  <SelectValue placeholder="Select game" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="memory-match">Memory Match</SelectItem>
                  <SelectItem value="word-builder">Word Builder</SelectItem>
                  <SelectItem value="sound-match">Sound Match</SelectItem>
                  <SelectItem value="rhyme-time">Rhyme Time</SelectItem>
                  <SelectItem value="word-scramble">Word Scramble</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="difficulty">Difficulty</Label>
              <Select value={difficulty} onValueChange={setDifficulty}>
                <SelectTrigger id="difficulty">
                  <SelectValue placeholder="Select difficulty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="expert">Expert</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="session-date">Date</Label>
                <Input 
                  id="session-date" 
                  type="date" 
                  value={sessionDate}
                  onChange={(e) => setSessionDate(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="session-time">Time</Label>
                <Input 
                  id="session-time" 
                  type="time" 
                  value={sessionTime}
                  onChange={(e) => setSessionTime(e.target.value)}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="session-duration">Duration (minutes)</Label>
              <Select value={duration} onValueChange={setDuration}>
                <SelectTrigger id="session-duration">
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 minutes</SelectItem>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="45">45 minutes</SelectItem>
                  <SelectItem value="60">60 minutes</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="session-notes">Notes (optional)</Label>
              <Input 
                id="session-notes" 
                placeholder="Add session notes..." 
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                resetForm();
                setIsNewSessionOpen(false);
              }}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button 
              type="submit"
              onClick={handleScheduleSession}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Scheduling..." : "Schedule"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TherapistSchedule;
