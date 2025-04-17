
import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { LogOut, User } from 'lucide-react';

const Header: React.FC = () => {
  const { currentUser, logout, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <header className="bg-white shadow-sm py-4">
        <div className="container mx-auto flex justify-between items-center px-4">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bubblegum text-therapy-vibrant-purple">EmotionPlay</span>
            <span className="text-xl font-bubblegum text-therapy-vibrant-blue">Therapy Hub</span>
          </Link>
          <div className="space-x-4">
            <Link to="/login">
              <Button variant="outline">Login</Button>
            </Link>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="bg-white shadow-sm py-4">
      <div className="container mx-auto flex justify-between items-center px-4">
        <Link to="/" className="flex items-center space-x-2">
          <span className="text-2xl font-bubblegum text-therapy-vibrant-purple">EmotionPlay</span>
          <span className="text-xl font-bubblegum text-therapy-vibrant-blue">Therapy Hub</span>
        </Link>
        
        <div className="flex items-center space-x-4">
          {currentUser.role === 'therapist' && (
            <nav>
              <ul className="flex space-x-6">
                <li>
                  <Link to="/therapist" className="font-medium text-gray-600 hover:text-therapy-vibrant-purple">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link to="/therapist/children" className="font-medium text-gray-600 hover:text-therapy-vibrant-purple">
                    Children
                  </Link>
                </li>
                <li>
                  <Link to="/therapist/reports" className="font-medium text-gray-600 hover:text-therapy-vibrant-purple">
                    Reports
                  </Link>
                </li>
              </ul>
            </nav>
          )}
          
          {currentUser.role === 'child' && (
            <nav>
              <ul className="flex space-x-6">
                <li>
                  <Link to="/child" className="font-medium text-gray-600 hover:text-therapy-vibrant-purple">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/games" className="font-medium text-gray-600 hover:text-therapy-vibrant-purple">
                    Games
                  </Link>
                </li>
                <li>
                  <Link to="/child/progress" className="font-medium text-gray-600 hover:text-therapy-vibrant-purple">
                    My Progress
                  </Link>
                </li>
              </ul>
            </nav>
          )}
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                <Avatar>
                  <AvatarImage src={currentUser.avatarUrl} />
                  <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <div className="flex items-center justify-start gap-2 p-2">
                <div className="flex flex-col space-y-1 leading-none">
                  <p className="font-medium">{currentUser.name}</p>
                  <p className="text-sm text-muted-foreground capitalize">{currentUser.role}</p>
                </div>
              </div>
              <DropdownMenuItem asChild>
                <Link to="/profile" className="flex items-center gap-2 cursor-pointer w-full">
                  <User className="h-4 w-4" />
                  <span>Profile</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={logout} className="flex items-center gap-2 cursor-pointer">
                <LogOut className="h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default Header;
