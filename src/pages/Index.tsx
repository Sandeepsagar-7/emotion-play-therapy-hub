
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Brain, Clock, Gamepad2, Laugh, User2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Index: React.FC = () => {
  const { isAuthenticated } = useAuth();
  
  const features = [
    {
      icon: <Laugh className="h-10 w-10 text-therapy-vibrant-purple" />,
      title: "Emotion Recognition",
      description: "Interactive games that help identify and understand different emotions"
    },
    {
      icon: <Brain className="h-10 w-10 text-therapy-vibrant-blue" />,
      title: "Cognitive Development",
      description: "Games designed to improve memory, language, and problem-solving skills"
    },
    {
      icon: <Clock className="h-10 w-10 text-therapy-vibrant-orange" />,
      title: "Progress Tracking",
      description: "Detailed insights and reports to monitor emotional growth over time"
    },
    {
      icon: <Gamepad2 className="h-10 w-10 text-therapy-vibrant-pink" />,
      title: "Fun Games",
      description: "Engaging activities that make therapy enjoyable for children"
    }
  ];
  
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm py-4">
        <div className="container mx-auto flex justify-between items-center px-4">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bubblegum text-therapy-vibrant-purple">EmotionPlay</span>
            <span className="text-xl font-bubblegum text-therapy-vibrant-blue">Therapy Hub</span>
          </div>
          
          <div className="space-x-4">
            {isAuthenticated ? (
              <Link to={'/child'}>
                <Button>Go to Dashboard</Button>
              </Link>
            ) : (
              <Link to="/login">
                <Button>Login</Button>
              </Link>
            )}
          </div>
        </div>
      </header>
      
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-therapy-purple to-therapy-blue py-20 px-4">
        <div className="container mx-auto flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 md:pr-10 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bubblegum mb-6 text-therapy-vibrant-purple">
              Making Therapy <span className="text-therapy-vibrant-blue">Fun</span> and <span className="text-therapy-vibrant-orange">Effective</span>
            </h1>
            <p className="text-xl mb-8">
              An interactive platform for therapists and children that combines emotion detection with engaging games to improve emotional intelligence.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/login?role=child">
                <Button size="lg" className="btn-child">
                  For Children
                </Button>
              </Link>
              <Link to="/login?role=therapist">
                <Button size="lg" variant="outline" className="btn-therapist">
                  For Therapists
                </Button>
              </Link>
            </div>
          </div>
          <div className="md:w-1/2">
            <div className="relative">
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden transform rotate-2 animate-float">
                <img 
                  src="https://img.freepik.com/free-vector/happy-diverse-students-celebrating-graduation-from-school_74855-5853.jpg" 
                  alt="Children playing therapy games" 
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-therapy-vibrant-purple rounded-full p-4 shadow-lg animate-bounce-small">
                <Laugh className="h-8 w-8 text-white" />
              </div>
              <div className="absolute -top-6 -right-6 bg-therapy-vibrant-orange rounded-full p-4 shadow-lg animate-pulse-gentle">
                <Brain className="h-8 w-8 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bubblegum text-center mb-12">How It Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-none shadow-lg">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className="mb-4 p-3 bg-therapy-gray rounded-full">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Games Preview Section */}
      <section className="py-20 px-4 bg-therapy-gray">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bubblegum text-center mb-6">Engaging Therapy Games</h2>
          <p className="text-center max-w-2xl mx-auto mb-12">
            Our platform offers a variety of interactive games specifically designed to help children recognize and understand emotions while having fun.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="game-card bg-therapy-purple">
              <div className="text-3xl mb-4">🧩</div>
              <h3 className="text-xl font-bubblegum mb-2">Memory Match</h3>
              <p className="text-sm mb-4">Match emotion cards and improve memory skills</p>
              <span className="text-therapy-vibrant-purple font-semibold">Play Now</span>
            </div>
            
            <div className="game-card bg-therapy-blue">
              <div className="text-3xl mb-4">📝</div>
              <h3 className="text-xl font-bubblegum mb-2">Word Builder</h3>
              <p className="text-sm mb-4">Build words related to feelings and emotions</p>
              <span className="text-therapy-vibrant-purple font-semibold">Coming Soon</span>
            </div>
            
            <div className="game-card bg-therapy-yellow">
              <div className="text-3xl mb-4">🎵</div>
              <h3 className="text-xl font-bubblegum mb-2">Sound Match</h3>
              <p className="text-sm mb-4">Match sounds with the appropriate emotions</p>
              <span className="text-therapy-vibrant-purple font-semibold">Coming Soon</span>
            </div>
          </div>
        </div>
      </section>
      
      {/* User Roles Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bubblegum text-center mb-12">Who It's For</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <Card className="border-none shadow-lg overflow-hidden">
              <CardContent className="p-0">
                <div className="bg-therapy-vibrant-purple p-6 text-white">
                  <div className="flex items-center mb-4">
                    <User2 className="h-6 w-6 mr-2" />
                    <h3 className="text-2xl font-bubblegum">For Therapists</h3>
                  </div>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center">
                      <span className="mr-2">✓</span>
                      <span>Track emotional development of children</span>
                    </li>
                    <li className="flex items-center">
                      <span className="mr-2">✓</span>
                      <span>Access detailed session reports</span>
                    </li>
                    <li className="flex items-center">
                      <span className="mr-2">✓</span>
                      <span>Schedule therapy sessions</span>
                    </li>
                    <li className="flex items-center">
                      <span className="mr-2">✓</span>
                      <span>Customize games for individual needs</span>
                    </li>
                  </ul>
                  <Link to="/login?role=therapist">
                    <Button className="w-full bg-white text-therapy-vibrant-purple hover:bg-gray-100">
                      Therapist Login
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-none shadow-lg overflow-hidden">
              <CardContent className="p-0">
                <div className="bg-therapy-vibrant-blue p-6 text-white">
                  <div className="flex items-center mb-4">
                    <User2 className="h-6 w-6 mr-2" />
                    <h3 className="text-2xl font-bubblegum">For Children</h3>
                  </div>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center">
                      <span className="mr-2">✓</span>
                      <span>Fun, engaging game experience</span>
                    </li>
                    <li className="flex items-center">
                      <span className="mr-2">✓</span>
                      <span>Learn to recognize emotions</span>
                    </li>
                    <li className="flex items-center">
                      <span className="mr-2">✓</span>
                      <span>Track your progress</span>
                    </li>
                    <li className="flex items-center">
                      <span className="mr-2">✓</span>
                      <span>Earn badges and achievements</span>
                    </li>
                  </ul>
                  <Link to="/login?role=child">
                    <Button className="w-full bg-white text-therapy-vibrant-blue hover:bg-gray-100">
                      Child Login
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-therapy-gray py-10 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <span className="text-2xl font-bubblegum text-therapy-vibrant-purple">EmotionPlay</span>
            <span className="text-xl font-bubblegum text-therapy-vibrant-blue">Therapy Hub</span>
          </div>
          
          <p className="mb-6">
            A platform designed to make therapy engaging and effective for children and therapists alike.
          </p>
          
          <div className="flex justify-center space-x-6 mb-6">
            <Link to="/about" className="hover:text-therapy-vibrant-purple">About</Link>
            <Link to="/contact" className="hover:text-therapy-vibrant-purple">Contact</Link>
            <Link to="/privacy" className="hover:text-therapy-vibrant-purple">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-therapy-vibrant-purple">Terms of Service</Link>
          </div>
          
          <p className="text-sm text-gray-500">
            © 2023 EmotionPlay Therapy Hub. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
