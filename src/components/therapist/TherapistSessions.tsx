
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const TherapistSessions = () => {
  return (
    <div className="container mx-auto p-4 space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Session History</h1>
        
        <Button>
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
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Child" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Children</SelectItem>
                  <SelectItem value="alex">Alex</SelectItem>
                  <SelectItem value="jamie">Jamie</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Game Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Games</SelectItem>
                  <SelectItem value="memory-match">Memory Match</SelectItem>
                  <SelectItem value="word-builder">Word Builder</SelectItem>
                  <SelectItem value="sound-match">Sound Match</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Input type="date" placeholder="From Date" />
            </div>
            
            <div>
              <Input type="date" placeholder="To Date" />
            </div>
          </div>
          
          <Button className="mt-4">
            Apply Filters
          </Button>
        </CardContent>
      </Card>
      
      <div className="space-y-6">
        <h2 className="text-xl font-semibold">April 2023</h2>
        
        {/* Session cards would be displayed here */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className="text-lg font-medium">Memory Match Session</h3>
                  <p className="text-sm text-gray-500">Alex • April 15, 2023</p>
                </div>
                <Button variant="outline" size="sm">View</Button>
              </div>
              
              <div className="border-t pt-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                  <div>
                    <p className="text-sm text-gray-500">Duration</p>
                    <p className="font-medium">25 min</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Difficulty</p>
                    <p className="font-medium">Beginner</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Score</p>
                    <p className="font-medium">8/10</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Primary Emotion</p>
                    <p className="font-medium">Joy</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className="text-lg font-medium">Word Builder Session</h3>
                  <p className="text-sm text-gray-500">Jamie • April 14, 2023</p>
                </div>
                <Button variant="outline" size="sm">View</Button>
              </div>
              
              <div className="border-t pt-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                  <div>
                    <p className="text-sm text-gray-500">Duration</p>
                    <p className="font-medium">30 min</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Difficulty</p>
                    <p className="font-medium">Intermediate</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Score</p>
                    <p className="font-medium">12/15</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Primary Emotion</p>
                    <p className="font-medium">Focus</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="text-center mt-8">
          <Button variant="outline">Load More Sessions</Button>
        </div>
      </div>
    </div>
  );
};

export default TherapistSessions;
