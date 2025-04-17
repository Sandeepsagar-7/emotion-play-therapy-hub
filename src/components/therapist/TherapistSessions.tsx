
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/context/AuthContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { GameType } from '@/types';

const TherapistSessions = () => {
  const { getChildren } = useAuth();
  const children = getChildren();
  const [isNewSessionOpen, setIsNewSessionOpen] = useState(false);
  const [selectedChild, setSelectedChild] = useState<string>("");
  const [selectedGame, setSelectedGame] = useState<GameType | "">("");
  const [difficulty, setDifficulty] = useState<string>("");
  const [date, setDate] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const [duration, setDuration] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter states
  const [filterChild, setFilterChild] = useState<string>("all");
  const [filterGameType, setFilterGameType] = useState<string>("all");
  const [filterFromDate, setFilterFromDate] = useState<string>("");
  const [filterToDate, setFilterToDate] = useState<string>("");

  const handleScheduleSession = () => {
    setIsSubmitting(true);
    
    // Validate inputs
    if (!selectedChild || !selectedGame || !difficulty || !date || !time || !duration) {
      toast.error("Please fill in all required fields");
      setIsSubmitting(false);
      return;
    }

    // Here you would typically save the session to a database
    // For now, we'll just show a success message
    setTimeout(() => {
      toast.success("Session scheduled successfully!");
      setIsNewSessionOpen(false);
      resetForm();
      setIsSubmitting(false);
    }, 1000);
  };

  const resetForm = () => {
    setSelectedChild("");
    setSelectedGame("");
    setDifficulty("");
    setDate("");
    setTime("");
    setDuration("");
    setNotes("");
  };

  return (
    <div className="container mx-auto p-4 space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Session History</h1>
        
        <Button onClick={() => setIsNewSessionOpen(true)}>
          New Session
        </Button>
      </div>
      
      <Card>
        <CardHeader className="pb-0">
          <CardTitle>Filter Sessions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
            <div>
              <Select value={filterChild} onValueChange={setFilterChild}>
                <SelectTrigger>
                  <SelectValue placeholder="Child" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Children</SelectItem>
                  {children.map(child => (
                    <SelectItem key={child.id} value={child.id}>{child.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Select value={filterGameType} onValueChange={setFilterGameType}>
                <SelectTrigger>
                  <SelectValue placeholder="Game Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Games</SelectItem>
                  <SelectItem value="memory-match">Memory Match</SelectItem>
                  <SelectItem value="word-builder">Word Builder</SelectItem>
                  <SelectItem value="sound-match">Sound Match</SelectItem>
                  <SelectItem value="rhyme-time">Rhyme Time</SelectItem>
                  <SelectItem value="word-scramble">Word Scramble</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Input 
                type="date" 
                placeholder="From Date" 
                value={filterFromDate}
                onChange={(e) => setFilterFromDate(e.target.value)}
              />
            </div>
            
            <div>
              <Input 
                type="date" 
                placeholder="To Date" 
                value={filterToDate}
                onChange={(e) => setFilterToDate(e.target.value)}
              />
            </div>
          </div>
          
          <Button className="mt-4" onClick={() => toast.info("Filter applied.")}>
            Apply Filters
          </Button>
        </CardContent>
      </Card>
      
      <div className="text-center py-10">
        <p className="text-gray-500 mb-4">No sessions found.</p>
        <p className="text-gray-500">Sessions will appear here once children complete games.</p>
      </div>
      
      {/* New Session Dialog */}
      <Dialog open={isNewSessionOpen} onOpenChange={setIsNewSessionOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Schedule New Session</DialogTitle>
            <DialogDescription>
              Create a scheduled session for a child to play a therapeutic game.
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
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="session-time">Time</Label>
                <Input 
                  id="session-time" 
                  type="time" 
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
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
              onClick={() => setIsNewSessionOpen(false)}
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

export default TherapistSessions;
