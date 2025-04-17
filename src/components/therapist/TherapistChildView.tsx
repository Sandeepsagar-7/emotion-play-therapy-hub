
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, BarChart, Calendar, Pencil } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

const TherapistChildView = () => {
  const { childId } = useParams();
  const navigate = useNavigate();
  const { getChildren } = useAuth();
  
  const children = getChildren();
  const child = children.find(c => c.id === childId);
  
  const [isAddNoteDialogOpen, setIsAddNoteDialogOpen] = useState(false);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleAddNote = () => {
    if (!noteTitle.trim() || !noteContent.trim()) {
      toast.error("Please fill in all fields");
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success("Note added successfully!");
      setIsAddNoteDialogOpen(false);
      setNoteTitle('');
      setNoteContent('');
      setIsSubmitting(false);
    }, 1000);
  };
  
  if (!child) {
    return (
      <div className="container mx-auto p-4">
        <div className="flex items-center mb-6">
          <Button variant="ghost" className="mr-2" onClick={() => navigate('/therapist')}>
            <ArrowLeft size={18} />
          </Button>
          <h1 className="text-3xl font-bold">Child Not Found</h1>
        </div>
        <p>The child you are looking for does not exist or you don't have access to their profile.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <div className="flex items-center mb-6">
        <Button variant="ghost" className="mr-2" onClick={() => navigate('/therapist')}>
          <ArrowLeft size={18} />
        </Button>
        <h1 className="text-3xl font-bold">{child.name}'s Profile</h1>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-32 h-32 rounded-full overflow-hidden mb-4">
                  <img 
                    src={child.avatarUrl} 
                    alt={child.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h2 className="text-2xl font-bold">{child.name}</h2>
                <p className="text-gray-500 mt-1">Age: {child.age}</p>
                
                <div className="mt-6 w-full">
                  <Button className="w-full flex items-center justify-center" variant="outline">
                    <Pencil size={16} className="mr-2" />
                    Edit Profile
                  </Button>
                </div>
              </div>
              
              <div className="mt-8">
                <h3 className="font-medium mb-2">Details</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Sessions</span>
                    <span>0</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Games Played</span>
                    <span>0</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Avg. Engagement</span>
                    <span>-</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Joy Score</span>
                    <span>-</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-lg">Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button className="w-full flex items-center justify-center" onClick={() => navigate('/therapist/schedule')}>
                <Calendar size={16} className="mr-2" />
                Schedule Session
              </Button>
              
              <Button className="w-full flex items-center justify-center" variant="outline">
                <BarChart size={16} className="mr-2" />
                Generate Report
              </Button>
            </CardContent>
          </Card>
        </div>
        
        <div className="lg:col-span-3">
          <Tabs defaultValue="progress">
            <TabsList className="mb-6">
              <TabsTrigger value="progress">Progress</TabsTrigger>
              <TabsTrigger value="sessions">Sessions</TabsTrigger>
              <TabsTrigger value="notes">Notes</TabsTrigger>
            </TabsList>
            
            <TabsContent value="progress">
              <Card>
                <CardHeader>
                  <CardTitle>Emotional Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-500 mb-6">
                    Visualize {child.name}'s emotional development over time.
                  </p>
                  
                  <div className="text-center py-10 text-gray-500">
                    No progress data available yet.
                    <br />
                    Data will appear when {child.name} completes sessions.
                  </div>
                  
                  <h3 className="text-lg font-medium mt-8 mb-4">Game Performance</h3>
                  
                  <div className="text-center py-6 text-gray-500">
                    No game performance data available yet.
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="sessions">
              <Card>
                <CardHeader>
                  <CardTitle>Session History</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-500 mb-6">
                    View {child.name}'s past sessions and outcomes.
                  </p>
                  
                  <div className="text-center py-10 text-gray-500">
                    No session history available yet.
                    <br />
                    Session data will appear here after {child.name} completes sessions.
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="notes">
              <Card>
                <CardHeader>
                  <CardTitle>Therapist Notes</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-500 mb-6">
                    Record and track observations and notes for {child.name}.
                  </p>
                  
                  <div className="text-center py-10 text-gray-500 mb-4">
                    No notes available yet.
                    <br />
                    Add notes to track {child.name}'s progress.
                  </div>
                  
                  <div className="mt-6">
                    <Button onClick={() => setIsAddNoteDialogOpen(true)}>Add New Note</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Add Note Dialog */}
      <Dialog open={isAddNoteDialogOpen} onOpenChange={setIsAddNoteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Therapist Note</DialogTitle>
            <DialogDescription>
              Record your observations and assessments for {child.name}.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="note-title">Note Title</Label>
              <Input
                id="note-title"
                placeholder="Enter note title"
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="note-content">Content</Label>
              <Input
                id="note-content"
                placeholder="Enter note content"
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                className="min-h-[100px]"
                multiline
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setIsAddNoteDialogOpen(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button 
              onClick={handleAddNote}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Saving..." : "Save Note"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TherapistChildView;
