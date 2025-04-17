
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart, LineChart, PieChart, Download, Share2, Printer } from 'lucide-react';

const TherapistReports = () => {
  return (
    <div className="container mx-auto p-4 space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Reports & Analytics</h1>
        
        <div className="flex space-x-2">
          <Button variant="outline" size="sm" className="flex items-center">
            <Download size={16} className="mr-2" />
            Export
          </Button>
          <Button variant="outline" size="sm" className="flex items-center">
            <Printer size={16} className="mr-2" />
            Print
          </Button>
          <Button variant="outline" size="sm" className="flex items-center">
            <Share2 size={16} className="mr-2" />
            Share
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center">
              <BarChart size={18} className="mr-2" />
              Sessions Overview
            </CardTitle>
            <CardDescription>Total sessions: 56</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-48 flex items-center justify-center bg-gray-50 rounded-md">
              <p className="text-gray-400">Sessions chart will appear here</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center">
              <LineChart size={18} className="mr-2" />
              Emotional Progress
            </CardTitle>
            <CardDescription>Across all children</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-48 flex items-center justify-center bg-gray-50 rounded-md">
              <p className="text-gray-400">Emotion chart will appear here</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center">
              <PieChart size={18} className="mr-2" />
              Game Distribution
            </CardTitle>
            <CardDescription>Most played games</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-48 flex items-center justify-center bg-gray-50 rounded-md">
              <p className="text-gray-400">Game distribution chart will appear here</p>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Detailed Reports</CardTitle>
          <CardDescription>
            View and analyze detailed reports by child, game, or emotion
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="by-child">
            <TabsList className="mb-6">
              <TabsTrigger value="by-child">By Child</TabsTrigger>
              <TabsTrigger value="by-game">By Game</TabsTrigger>
              <TabsTrigger value="by-emotion">By Emotion</TabsTrigger>
            </TabsList>
            
            <TabsContent value="by-child">
              <div className="space-y-6">
                <div className="border rounded-lg p-4">
                  <h3 className="font-medium text-lg mb-3">Alex</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Sessions</p>
                      <p className="text-2xl font-medium">24</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Improvement</p>
                      <p className="text-2xl font-medium text-green-600">+18%</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Last Session</p>
                      <p className="text-lg">April 15, 2023</p>
                    </div>
                  </div>
                  <Button variant="outline" className="mt-4">View Details</Button>
                </div>
                
                <div className="border rounded-lg p-4">
                  <h3 className="font-medium text-lg mb-3">Jamie</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Sessions</p>
                      <p className="text-2xl font-medium">32</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Improvement</p>
                      <p className="text-2xl font-medium text-green-600">+23%</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Last Session</p>
                      <p className="text-lg">April 14, 2023</p>
                    </div>
                  </div>
                  <Button variant="outline" className="mt-4">View Details</Button>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="by-game">
              <div className="space-y-6">
                <div className="border rounded-lg p-4">
                  <h3 className="font-medium text-lg mb-3">Memory Match</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Play Count</p>
                      <p className="text-2xl font-medium">43</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Avg. Engagement</p>
                      <p className="text-2xl font-medium">85%</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Top Emotion</p>
                      <p className="text-lg">Joy</p>
                    </div>
                  </div>
                  <Button variant="outline" className="mt-4">View Details</Button>
                </div>
                
                <div className="border rounded-lg p-4">
                  <h3 className="font-medium text-lg mb-3">Word Builder</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Play Count</p>
                      <p className="text-2xl font-medium">28</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Avg. Engagement</p>
                      <p className="text-2xl font-medium">72%</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Top Emotion</p>
                      <p className="text-lg">Concentration</p>
                    </div>
                  </div>
                  <Button variant="outline" className="mt-4">View Details</Button>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="by-emotion">
              <div className="space-y-6">
                <div className="border rounded-lg p-4">
                  <h3 className="font-medium text-lg mb-3">Joy</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Occurrences</p>
                      <p className="text-2xl font-medium">128</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Top Game</p>
                      <p className="text-lg">Memory Match</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Avg. Intensity</p>
                      <p className="text-2xl font-medium">7.6/10</p>
                    </div>
                  </div>
                  <Button variant="outline" className="mt-4">View Details</Button>
                </div>
                
                <div className="border rounded-lg p-4">
                  <h3 className="font-medium text-lg mb-3">Surprise</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Occurrences</p>
                      <p className="text-2xl font-medium">85</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Top Game</p>
                      <p className="text-lg">Sound Match</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Avg. Intensity</p>
                      <p className="text-2xl font-medium">8.2/10</p>
                    </div>
                  </div>
                  <Button variant="outline" className="mt-4">View Details</Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default TherapistReports;
