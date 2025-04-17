
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { AreaChart, Badge, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

const TherapistDashboard: React.FC = () => {
  const { currentUser, getChildren, addChild } = useAuth();
  const [isAddChildDialogOpen, setIsAddChildDialogOpen] = useState(false);
  const [newChildName, setNewChildName] = useState('');
  const [newChildAge, setNewChildAge] = useState('');
  const [newChildPassword, setNewChildPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const children = getChildren();

  const handleAddChild = async () => {
    if (!newChildName.trim()) {
      toast.error("Please enter a child's name");
      return;
    }
    
    if (!newChildPassword.trim()) {
      toast.error("Please enter a password for the child");
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      await addChild({
        name: newChildName,
        age: parseInt(newChildAge) || 5,
        password: newChildPassword
      });
      
      setNewChildName('');
      setNewChildAge('');
      setNewChildPassword('');
      setIsAddChildDialogOpen(false);
    } catch (error) {
      console.error('Error adding child:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto p-4 space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Therapist Dashboard</h1>
        <Link to="/therapist/schedule">
          <Button>
            Schedule Session
          </Button>
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Children</CardTitle>
            <CardDescription>Assigned children and progress</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {children.length > 0 ? (
                children.map((child) => (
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
                ))
              ) : (
                <div className="text-center py-4 text-gray-500">
                  No children added yet
                </div>
              )}
              
              <Button 
                variant="outline" 
                className="w-full mt-4" 
                size="sm" 
                onClick={() => setIsAddChildDialogOpen(true)}
              >
                <Plus className="h-4 w-4 mr-2" />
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
              {children.length > 0 ? (
                <div className="text-center py-4 text-gray-500">
                  No recent sessions yet
                </div>
              ) : (
                <div className="text-center py-4 text-gray-500">
                  Add children to see sessions
                </div>
              )}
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
              <div className="text-center py-4 text-gray-500">
                No upcoming sessions yet
              </div>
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
            <div className="text-center py-10 text-gray-500">
              No emotion progress data available yet.
              <br />
              Data will appear when children complete sessions.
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
            <div className="text-center py-10 text-gray-500">
              No game usage data available yet.
              <br />
              Data will appear when children play games.
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Child Dialog */}
      <Dialog open={isAddChildDialogOpen} onOpenChange={setIsAddChildDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Child</DialogTitle>
            <DialogDescription>
              Enter the child's information below to add them to your client list.
              <br />
              The child will use these credentials to log in.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="child-name">Child's Name</Label>
              <Input
                id="child-name"
                placeholder="Enter name"
                value={newChildName}
                onChange={(e) => setNewChildName(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="child-password">Child's Password</Label>
              <Input
                id="child-password"
                type="password"
                placeholder="Enter password"
                value={newChildPassword}
                onChange={(e) => setNewChildPassword(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="child-age">Age</Label>
              <Input
                id="child-age"
                type="number"
                placeholder="Enter age"
                min="1"
                max="18"
                value={newChildAge}
                onChange={(e) => setNewChildAge(e.target.value)}
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setIsAddChildDialogOpen(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button 
              onClick={handleAddChild}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Adding..." : "Add Child"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TherapistDashboard;
