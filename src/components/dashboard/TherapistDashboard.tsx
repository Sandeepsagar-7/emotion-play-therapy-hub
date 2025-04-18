
import React, { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '../../context/AuthContext';
import { Child } from '@/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, Users, Calendar, ChartBar } from 'lucide-react';
import { Link } from 'react-router-dom';

const TherapistDashboard = () => {
  const { user, getChildren, addChild } = useAuth();
  const [children, setChildren] = useState<Child[]>([]);
  const [openAddChildDialog, setOpenAddChildDialog] = useState(false);
  const [newChildName, setNewChildName] = useState('');
  const [newChildAge, setNewChildAge] = useState('');
  const [newChildPassword, setNewChildPassword] = useState('');
  
  useEffect(() => {
    if (user) {
      setChildren(getChildren());
    }
  }, [user, getChildren]);
  
  const handleAddChild = () => {
    const childData = {
      name: newChildName,
      age: parseInt(newChildAge),
      password: newChildPassword,
      role: 'child' as const,
      therapistId: user?.id || ''
    };
    
    addChild(childData);
    setOpenAddChildDialog(false);
    setNewChildName('');
    setNewChildAge('');
    setNewChildPassword('');
    setChildren(getChildren());
  };
  
  if (!user) {
    return <div>Loading...</div>;
  }
  
  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bubblegum text-therapy-vibrant-purple">
          Welcome, {user.name}
        </h1>
        <Button className="flex items-center gap-2" onClick={() => setOpenAddChildDialog(true)}>
          <Plus size={16} />
          Add New Child
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bubblegum">Children</h2>
              <Users size={20} />
            </div>
            <div className="text-3xl font-bold">{children.length}</div>
            <p className="text-gray-500 text-sm">Total children registered</p>
            <Link to="/therapist/children" className="text-therapy-vibrant-blue text-sm mt-2 block">
              View all children
            </Link>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bubblegum">Sessions</h2>
              <Calendar size={20} />
            </div>
            <div className="text-3xl font-bold">14</div>
            <p className="text-gray-500 text-sm">Upcoming sessions this week</p>
            <Link to="/therapist/schedule" className="text-therapy-vibrant-blue text-sm mt-2 block">
              View schedule
            </Link>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bubblegum">Progress</h2>
              <ChartBar size={20} />
            </div>
            <div className="text-3xl font-bold">75%</div>
            <p className="text-gray-500 text-sm">Average completion rate</p>
            <Link to="/therapist/reports" className="text-therapy-vibrant-blue text-sm mt-2 block">
              View reports
            </Link>
          </CardContent>
        </Card>
      </div>
      
      <h2 className="text-2xl font-bubblegum text-therapy-vibrant-blue mb-4">
        Recent Activities
      </h2>
      
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="space-y-4">
            {children.length > 0 ? (
              children.map((child, index) => (
                <div key={index} className="flex items-center justify-between border-b pb-3">
                  <div>
                    <h3 className="font-medium">{child.name}</h3>
                    <p className="text-sm text-gray-500">
                      Last session: 3 days ago - Memory Match Game
                    </p>
                  </div>
                  <Link
                    to={`/therapist/child/${child.id}`}
                    className="text-therapy-vibrant-blue text-sm"
                  >
                    View Details
                  </Link>
                </div>
              ))
            ) : (
              <p>No children registered yet. Add a child to get started.</p>
            )}
          </div>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-bubblegum mb-4">Recent Reports</h2>
            <div className="space-y-3">
              <div className="p-3 bg-gray-50 rounded-lg">
                <h3 className="font-medium">Monthly Progress Summary</h3>
                <p className="text-sm text-gray-500">Generated 3 days ago</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <h3 className="font-medium">Emotion Analytics Report</h3>
                <p className="text-sm text-gray-500">Generated 1 week ago</p>
              </div>
            </div>
            <div className="mt-4">
              <Link
                to="/therapist/reports"
                className="text-therapy-vibrant-blue text-sm"
              >
                View All Reports
              </Link>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-bubblegum mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="h-auto py-3">
                Schedule Session
              </Button>
              <Button variant="outline" className="h-auto py-3">
                Generate Report
              </Button>
              <Button variant="outline" className="h-auto py-3">
                Add Game Recommendation
              </Button>
              <Button variant="outline" className="h-auto py-3">
                Update Child Profile
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Dialog open={openAddChildDialog} onOpenChange={setOpenAddChildDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Child</DialogTitle>
            <DialogDescription>
              Enter child's information to create a new profile.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div>
              <Label htmlFor="childName">Name</Label>
              <Input
                id="childName"
                value={newChildName}
                onChange={(e) => setNewChildName(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="childAge">Age</Label>
              <Input
                id="childAge"
                type="number"
                value={newChildAge}
                onChange={(e) => setNewChildAge(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="childPassword">Password</Label>
              <Input
                id="childPassword"
                type="password"
                value={newChildPassword}
                onChange={(e) => setNewChildPassword(e.target.value)}
              />
              <p className="text-xs text-gray-500 mt-1">
                This will be used for the child to log in.
              </p>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpenAddChildDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddChild}>Add Child</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TherapistDashboard;
