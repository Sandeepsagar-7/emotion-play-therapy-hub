
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const TherapistGameStats = () => {
  // Mock data for game statistics
  const gamesData = [
    { name: 'Memory Match', usagePercent: 43, sessions: 24, avgTime: 18, topEmotion: 'Joy' },
    { name: 'Word Builder', usagePercent: 28, sessions: 15, avgTime: 23, topEmotion: 'Focus' },
    { name: 'Sound Match', usagePercent: 15, sessions: 8, avgTime: 15, topEmotion: 'Surprise' },
    { name: 'Rhyme Time', usagePercent: 10, sessions: 6, avgTime: 20, topEmotion: 'Interest' },
    { name: 'Word Scramble', usagePercent: 4, sessions: 3, avgTime: 25, topEmotion: 'Concentration' },
  ];

  return (
    <div className="container mx-auto p-4 space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Game Usage Statistics</h1>
        
        <Select defaultValue="all-time">
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Time period" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="last-week">Last Week</SelectItem>
            <SelectItem value="last-month">Last Month</SelectItem>
            <SelectItem value="last-3-months">Last 3 Months</SelectItem>
            <SelectItem value="all-time">All Time</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-500">Total Play Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">56</p>
            <p className="text-sm text-green-600 mt-1">+12% from last period</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-500">Average Session Time</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">20 min</p>
            <p className="text-sm text-green-600 mt-1">+3 min from last period</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-500">Most Popular Game</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">Memory Match</p>
            <p className="text-sm text-gray-500 mt-1">43% of all sessions</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-500">Top Emotion</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">Joy</p>
            <p className="text-sm text-gray-500 mt-1">38% of emotional responses</p>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Game Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="usage">
            <TabsList className="mb-6">
              <TabsTrigger value="usage">Usage</TabsTrigger>
              <TabsTrigger value="emotions">Emotions</TabsTrigger>
              <TabsTrigger value="progress">Progress</TabsTrigger>
            </TabsList>
            
            <TabsContent value="usage">
              <div className="space-y-8">
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-md">
                  <p className="text-gray-400">Game usage chart will appear here</p>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium">Game</th>
                        <th className="text-center py-3 px-4 font-medium">Usage %</th>
                        <th className="text-center py-3 px-4 font-medium">Sessions</th>
                        <th className="text-center py-3 px-4 font-medium">Avg. Time</th>
                        <th className="text-center py-3 px-4 font-medium">Top Emotion</th>
                      </tr>
                    </thead>
                    <tbody>
                      {gamesData.map((game, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{game.name}</td>
                          <td className="py-3 px-4 text-center">{game.usagePercent}%</td>
                          <td className="py-3 px-4 text-center">{game.sessions}</td>
                          <td className="py-3 px-4 text-center">{game.avgTime} min</td>
                          <td className="py-3 px-4 text-center">{game.topEmotion}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="emotions">
              <div className="space-y-8">
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-md">
                  <p className="text-gray-400">Emotions chart will appear here</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">Memory Match</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span>Joy</span>
                          <span>45%</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full">
                          <div className="h-full bg-green-500 rounded-full" style={{ width: '45%' }}></div>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span>Surprise</span>
                          <span>25%</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full">
                          <div className="h-full bg-blue-500 rounded-full" style={{ width: '25%' }}></div>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span>Confusion</span>
                          <span>15%</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full">
                          <div className="h-full bg-yellow-500 rounded-full" style={{ width: '15%' }}></div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">Word Builder</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span>Focus</span>
                          <span>40%</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full">
                          <div className="h-full bg-purple-500 rounded-full" style={{ width: '40%' }}></div>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span>Frustration</span>
                          <span>30%</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full">
                          <div className="h-full bg-red-500 rounded-full" style={{ width: '30%' }}></div>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span>Joy</span>
                          <span>20%</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full">
                          <div className="h-full bg-green-500 rounded-full" style={{ width: '20%' }}></div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">Sound Match</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span>Surprise</span>
                          <span>50%</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full">
                          <div className="h-full bg-blue-500 rounded-full" style={{ width: '50%' }}></div>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span>Joy</span>
                          <span>35%</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full">
                          <div className="h-full bg-green-500 rounded-full" style={{ width: '35%' }}></div>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span>Interest</span>
                          <span>15%</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full">
                          <div className="h-full bg-orange-500 rounded-full" style={{ width: '15%' }}></div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="progress">
              <div className="space-y-8">
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-md">
                  <p className="text-gray-400">Progress chart will appear here</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">Alex</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span>Memory Match</span>
                          <span>Level 5</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full">
                          <div className="h-full bg-green-500 rounded-full" style={{ width: '85%' }}></div>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span>Word Builder</span>
                          <span>Level 3</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full">
                          <div className="h-full bg-blue-500 rounded-full" style={{ width: '60%' }}></div>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span>Sound Match</span>
                          <span>Level 2</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full">
                          <div className="h-full bg-yellow-500 rounded-full" style={{ width: '40%' }}></div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">Jamie</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span>Memory Match</span>
                          <span>Level 4</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full">
                          <div className="h-full bg-green-500 rounded-full" style={{ width: '75%' }}></div>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span>Word Builder</span>
                          <span>Level 4</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full">
                          <div className="h-full bg-blue-500 rounded-full" style={{ width: '70%' }}></div>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span>Sound Match</span>
                          <span>Level 3</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full">
                          <div className="h-full bg-yellow-500 rounded-full" style={{ width: '55%' }}></div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default TherapistGameStats;
