
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Eye, EyeOff } from 'lucide-react';

const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState<'therapist' | 'child'>('therapist');
  const [isRegistering, setIsRegistering] = useState(false);
  
  // Therapist form state
  const [therapistName, setTherapistName] = useState('');
  const [therapistEmail, setTherapistEmail] = useState('');
  const [therapistPassword, setTherapistPassword] = useState('');
  
  // Child form state
  const [childName, setChildName] = useState('');
  const [childPassword, setChildPassword] = useState('');
  const [childAge, setChildAge] = useState('');
  
  const handleTherapistLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      if (isRegistering) {
        const success = register(therapistName, therapistEmail, therapistPassword, 'therapist');
        if (success) {
          toast.success('Registration successful! You are now logged in.');
          navigate('/therapist');
        } else {
          toast.error('Registration failed. Username may already exist.');
        }
      } else {
        const success = login(therapistName, therapistPassword);
        if (success) {
          toast.success('Login successful!');
          navigate('/therapist');
        } else {
          toast.error('Invalid credentials. Please try again.');
        }
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Authentication failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleChildLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      if (isRegistering) {
        // Child registration requires a therapist ID which we don't have in this form
        toast.error('Child accounts must be created by a therapist');
      } else {
        const success = login(childName, childPassword);
        if (success) {
          toast.success('Login successful!');
          navigate('/child');
        } else {
          toast.error('Invalid credentials. Please try again.');
        }
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Authentication failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
      <Card className="w-full max-w-md mx-4">
        <CardHeader className="space-y-2">
          <div className="flex justify-center mb-4">
            <span className="text-3xl font-bubblegum text-therapy-vibrant-purple">
              EmotionPlay <span className="text-therapy-vibrant-blue">Login</span>
            </span>
          </div>
          <CardDescription>
            {isRegistering ? "Create a new account" : "Enter your login details"}
          </CardDescription>
          <div className="flex justify-end">
            <Button 
              variant="link" 
              onClick={() => setIsRegistering(!isRegistering)} 
              className="p-0 h-auto"
            >
              {isRegistering ? "Already have an account? Log in" : "Don't have an account? Register"}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs 
            defaultValue="therapist" 
            value={activeTab}
            onValueChange={(value) => setActiveTab(value as 'therapist' | 'child')}
          >
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="therapist">Therapist</TabsTrigger>
              <TabsTrigger value="child">Child</TabsTrigger>
            </TabsList>
            
            <TabsContent value="therapist">
              <form onSubmit={handleTherapistLogin} className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="therapist-name">Name</Label>
                  <Input 
                    id="therapist-name" 
                    placeholder="Enter your name" 
                    value={therapistName}
                    onChange={(e) => setTherapistName(e.target.value)}
                    required
                  />
                </div>
                
                {isRegistering && (
                  <div className="space-y-2">
                    <Label htmlFor="therapist-email">Email</Label>
                    <Input 
                      id="therapist-email" 
                      type="email"
                      placeholder="name@example.com" 
                      value={therapistEmail}
                      onChange={(e) => setTherapistEmail(e.target.value)}
                      required
                    />
                  </div>
                )}
                
                <div className="space-y-2">
                  <Label htmlFor="therapist-password">Password</Label>
                  <div className="relative">
                    <Input 
                      id="therapist-password" 
                      type={showPassword ? "text" : "password"}
                      placeholder="********" 
                      value={therapistPassword}
                      onChange={(e) => setTherapistPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={isLoading}
                >
                  {isLoading ? "Please wait..." : isRegistering ? "Register" : "Sign In"}
                </Button>
              </form>
            </TabsContent>
            
            <TabsContent value="child">
              <form onSubmit={handleChildLogin} className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="child-name">Name</Label>
                  <Input 
                    id="child-name" 
                    placeholder="Your name" 
                    value={childName}
                    onChange={(e) => setChildName(e.target.value)}
                    required
                  />
                </div>
                
                {isRegistering && (
                  <div className="space-y-2">
                    <Label htmlFor="child-age">Age</Label>
                    <Input 
                      id="child-age" 
                      type="number"
                      placeholder="Age" 
                      value={childAge}
                      onChange={(e) => setChildAge(e.target.value)}
                      min="1"
                      max="18"
                      required
                    />
                  </div>
                )}
                
                <div className="space-y-2">
                  <Label htmlFor="child-password">Password</Label>
                  <div className="relative">
                    <Input 
                      id="child-password" 
                      type={showPassword ? "text" : "password"}
                      placeholder="********" 
                      value={childPassword}
                      onChange={(e) => setChildPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-therapy-vibrant-purple to-therapy-vibrant-blue" 
                  disabled={isRegistering || isLoading}
                >
                  {isLoading ? "Please wait..." : "Sign In"}
                </Button>
                
                {isRegistering && (
                  <div className="text-center text-sm text-yellow-600 mt-2">
                    Child accounts must be created by a therapist
                  </div>
                )}
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginForm;
