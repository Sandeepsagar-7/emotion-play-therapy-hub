
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar as CalendarIcon, Clock, Plus } from 'lucide-react';
import { useState } from 'react';

const TherapistSchedule = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [isNewSessionOpen, setIsNewSessionOpen] = useState(false);
  
  // Mock scheduled sessions
  const scheduledSessions = [
    {
      id: 1,
      childName: 'Alex',
      date: '2023-04-18',
      timeStart: '15:00',
      timeEnd: '15:30',
      gameType: 'Memory Match'
    },
    {
      id: 2,
      childName: 'Jamie',
      date: '2023-04-20',
      timeStart: '14:30',
      timeEnd: '15:00',
      gameType: 'Word Builder'
    }
  ];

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
              
              {scheduledSessions.length > 0 ? (
                <div className="space-y-3">
                  {scheduledSessions.map(session => (
                    <div key={session.id} className="border rounded-md p-3">
                      <div className="flex justify-between">
                        <h4 className="font-medium">{session.childName}</h4>
                        <span className="text-sm text-gray-500">{session.date}</span>
                      </div>
                      <div className="flex items-center text-sm mt-1">
                        <Clock size={14} className="mr-1" />
                        <span>{session.timeStart} - {session.timeEnd}</span>
                      </div>
                      <p className="text-sm mt-1">{session.gameType}</p>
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
                    <p className="text-sm font-medium">Game: {session.gameType}</p>
                    <p className="text-sm text-gray-500 mt-1">Difficulty: Beginner</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 text-center">
              <Button variant="outline">View All Sessions</Button>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* New Session Dialog */}
      <Dialog open={isNewSessionOpen} onOpenChange={setIsNewSessionOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Schedule New Session</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="child">Child</Label>
              <Select>
                <SelectTrigger id="child">
                  <SelectValue placeholder="Select child" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="alex">Alex</SelectItem>
                  <SelectItem value="jamie">Jamie</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="game-type">Game Type</Label>
              <Select>
                <SelectTrigger id="game-type">
                  <SelectValue placeholder="Select game" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="memory-match">Memory Match</SelectItem>
                  <SelectItem value="word-builder">Word Builder</SelectItem>
                  <SelectItem value="sound-match">Sound Match</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="session-date">Date</Label>
                <Input id="session-date" type="date" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="session-time">Time</Label>
                <Input id="session-time" type="time" />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="session-duration">Duration (minutes)</Label>
              <Select>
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
              <Input id="session-notes" placeholder="Add session notes..." />
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsNewSessionOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Schedule
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TherapistSchedule;
