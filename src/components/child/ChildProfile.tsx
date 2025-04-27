
import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, Trophy, Star, GamepadIcon } from 'lucide-react';
import { Child, GameTypeStats } from '@/types';

const ChildProfile = () => {
  const { user } = useAuth();

  if (!user || user.role !== 'child') {
    return null;
  }

  // Cast user to Child type since we've verified it's a child
  const childUser = user as Child;

  return (
    <div className="container mx-auto p-4">
      <div className="mb-8">
        <div className="flex items-center gap-4">
          <Avatar className="h-20 w-20">
            <AvatarImage src={childUser.avatarUrl} alt={childUser.name} />
            <AvatarFallback>
              <User className="h-10 w-10" />
            </AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-3xl font-bubblegum text-therapy-vibrant-purple">
              {childUser.name}'s Profile
            </h1>
            <p className="text-gray-600">Age: {childUser.age || 'Not specified'}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5" />
              Total Points
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">
              {Object.values(childUser.gameStats || {}).reduce((acc, game) => 
                acc + ((game as GameTypeStats)?.bestScore || 0), 0)}
            </p>
            <p className="text-sm text-green-600">Keep playing to earn more!</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <GamepadIcon className="h-5 w-5" />
              Games Played
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">
              {Object.values(childUser.gameStats || {}).reduce((acc, game) => 
                acc + ((game as GameTypeStats)?.sessionsPlayed || 0), 0)}
            </p>
            <p className="text-sm text-blue-600">Across all game types</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5" />
              Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">0</p>
            <p className="text-sm text-purple-600">Play more to unlock achievements!</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Game Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(childUser.gameStats || {}).map(([gameType, stats]) => (
                <div key={gameType} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="capitalize">{gameType.replace(/([A-Z])/g, ' $1').trim()}</span>
                    <span className="text-sm text-gray-500">
                      Best Score: {(stats as GameTypeStats)?.bestScore || 0}
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-therapy-vibrant-purple rounded-full transition-all duration-300"
                      style={{ 
                        width: `${Math.min(((stats as GameTypeStats)?.averageScore || 0) / 100 * 100, 100)}%` 
                      }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Sessions: {(stats as GameTypeStats)?.sessionsPlayed || 0}</span>
                    <span>Avg Score: {(stats as GameTypeStats)?.averageScore || 0}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-gray-500">
              <p>Your recent game activity will appear here</p>
              <p className="text-sm mt-2">Start playing to see your progress!</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ChildProfile;
