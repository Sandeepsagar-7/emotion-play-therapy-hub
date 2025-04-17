
import React from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, BarChart, Calendar, Pencil } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

const TherapistChildView = () => {
  const { childId } = useParams();
  const navigate = useNavigate();
  const { getChildren } = useAuth();
  
  const children = getChildren();
  const child = children.find(c => c.id === childId);
  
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
                    <span>12</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Games Played</span>
                    <span>28</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Avg. Engagement</span>
                    <span>75%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Joy Score</span>
                    <span>8.2/10</span>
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
              <Button className="w-full flex items-center justify-center">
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
                  
                  <div className="h-64 flex items-center justify-center bg-gray-50 rounded-md mb-4">
                    <p className="text-gray-400">Progress chart will appear here</p>
                  </div>
                  
                  <h3 className="text-lg font-medium mt-8 mb-4">Game Performance</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span>Memory Match</span>
                        <span className="text-green-600">Excellent</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full">
                        <div className="h-full bg-green-500 rounded-full" style={{ width: '80%' }}></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-1">
                        <span>Word Builder</span>
                        <span className="text-blue-600">Good</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full">
                        <div className="h-full bg-blue-500 rounded-full" style={{ width: '65%' }}></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-1">
                        <span>Sound Match</span>
                        <span className="text-yellow-600">Needs Practice</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full">
                        <div className="h-full bg-yellow-500 rounded-full" style={{ width: '45%' }}></div>
                      </div>
                    </div>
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
                  
                  <div className="space-y-4">
                    <div className="border rounded-lg p-4">
                      <div className="flex justify-between">
                        <h4 className="font-medium">Memory Match Session</h4>
                        <span className="text-gray-500 text-sm">April 15, 2023</span>
                      </div>
                      <p className="text-sm mt-1">Duration: 25 minutes</p>
                      <div className="mt-3 flex gap-2">
                        <span className="text-xs bg-blue-100 text-blue-800 rounded-full px-2 py-0.5">Joy</span>
                        <span className="text-xs bg-green-100 text-green-800 rounded-full px-2 py-0.5">Surprise</span>
                      </div>
                      <p className="text-sm mt-3">
                        {child.name} showed great enthusiasm and completed 3 levels with minimal assistance.
                      </p>
                    </div>
                    
                    <div className="border rounded-lg p-4">
                      <div className="flex justify-between">
                        <h4 className="font-medium">Word Builder Session</h4>
                        <span className="text-gray-500 text-sm">April 8, 2023</span>
                      </div>
                      <p className="text-sm mt-1">Duration: 30 minutes</p>
                      <div className="mt-3 flex gap-2">
                        <span className="text-xs bg-blue-100 text-blue-800 rounded-full px-2 py-0.5">Focus</span>
                        <span className="text-xs bg-yellow-100 text-yellow-800 rounded-full px-2 py-0.5">Frustration</span>
                        <span className="text-xs bg-blue-100 text-blue-800 rounded-full px-2 py-0.5">Joy</span>
                      </div>
                      <p className="text-sm mt-3">
                        Initial frustration with longer words, but showed improvement by the end of the session.
                      </p>
                    </div>
                  </div>
                  
                  <div className="mt-6 text-center">
                    <Button variant="outline">Load More Sessions</Button>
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
                  
                  <div className="space-y-6">
                    <div className="border-b pb-4">
                      <div className="flex justify-between mb-2">
                        <h4 className="font-medium">Progress Assessment</h4>
                        <span className="text-gray-500 text-sm">April 16, 2023</span>
                      </div>
                      <p className="text-sm">
                        {child.name} is showing steady improvement in emotional recognition, 
                        particularly with joy and surprise. Still has difficulty distinguishing 
                        between similar emotions like anger and frustration. Recommend more 
                        focused exercises on these emotion pairs.
                      </p>
                    </div>
                    
                    <div className="border-b pb-4">
                      <div className="flex justify-between mb-2">
                        <h4 className="font-medium">Session Feedback</h4>
                        <span className="text-gray-500 text-sm">April 10, 2023</span>
                      </div>
                      <p className="text-sm">
                        Great engagement today. {child.name} was able to maintain focus for 
                        the entire session. Responds well to positive reinforcement. Parent 
                        reported practice at home with the recommended exercises.
                      </p>
                    </div>
                  </div>
                  
                  <div className="mt-6">
                    <Button>Add New Note</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default TherapistChildView;
